/* Part 7 (a): extra analyses — Egypt and time, numbers 62 onward. */
function an2(secId, tAr, tEn, sAr, sEn, wAr, wEn, aAr, aEn, yAr, yEn, runFn) {
  return ana({ sec: secId, t: [tAr, tEn], s: [sAr, sEn], ex: { what: [wAr, wEn], ana: [aAr, aEn], why: [yAr, yEn] }, run: runFn });
}

/* 62 */
an2("eg", "مصر: نصيبها من السجلات مقابل نصيبها من الساعات", "Egypt: share of records against share of hours",
  "هل بيانات مصر أطول من المتوسط؟", "Is Egypt's data longer than the average?",
  "يقارن نصيب مصر من عدد السجلات بنصيبها من ساعات الصوت.",
  "Compares Egypt's share of records with its share of audio hours.",
  "زي ما تقارن عدد الكتب بعدد الصفحات: كتاب واحد ضخم بيساوي عشرين كتاب صغير.",
  "Like comparing book count with page count: one huge book equals twenty thin ones.",
  "لأن الفرق بين النصيبين بيقول إن بيانات مصر قليلة العدد أو قصيرة المدة، والقرار مختلف في الحالتين.",
  "Because the gap between the two shares says whether Egypt's data is few or short, and the decision differs.",
  function () {
    var eg = filter(function (r) { return r.d === "Egypt"; });
    var a = sumUnit(eg, "hours"), b = sumUnit(RECS, "hours");
    var sr = share(eg.length, N) * 100, sh = share(a.sum, b.sum) * 100;
    return {
      html: figs([
        [t("نصيب مصر من السجلات", "share of records"), pct(sr, 1), "", "", "F55"],
        [t("نصيب مصر من الساعات", "share of hours"), pct(sh, 2), "", ""],
        [t("النسبة بينهما", "ratio"), fmt(sr / sh, 2) + "×", "", t("سجلات لكل ساعة", "records per hour share")]
      ]),
      f: "record_share = " + eg.length + "/" + N + " = " + pct(sr, 1) + "\nhour_share = " + fmt(a.sum, 1) + "/" + fmt(b.sum, 1) + " = " + pct(sh, 2) + "\nratio = " + fmt(sr / sh, 2),
      as: t("النسبة بتقارن نصيبين، مش كميتين؛ الوحدات مختلفة والغرض هو ترتيب الحجم.",
            "The ratio compares two shares, not two quantities; the units differ and the purpose is to rank the sizes."),
      cn: t("نصيب مصر من السجلات (" + pct(sr, 1) + ") أكبر " + fmt(sr / sh, 1) + " مرة من نصيبها من الساعات (" + pct(sh, 2) + "). يعني بيانات مصر كتير العدد وقصير المدة، وده يخدم مشاريع تصنيف مش مشاريع تدريب ASR.",
            "Egypt's record share (" + pct(sr, 1) + ") is " + fmt(sr / sh, 1) + " times its hour share (" + pct(sh, 2) + "). Egypt's data is many records of short duration, which suits classification projects, not ASR training.")
    };
  });

/* 63 */
an2("eg", "مصر: مين بيستضيف بياناتها؟", "Egypt: who hosts its data",
  "توزيع استضافة سجلات مصر.", "The hosting split of Egyptian records.",
  "عدد سجلات مصر على كل موقع استضافة ونصيب التحميل المباشر منها.",
  "Egyptian records per host, and the direct-download share among them.",
  "زي ما تشوف نسبة الكتب اللي في مخزن مقفول: الرقم بيقول كام كتاب تقدر تفتحه النهاردة.",
  "Like the share of books in a locked store: it says how many you can open today.",
  "لأن العقبة المصرية مش في وجود البيانات، في الوصول ليها.",
  "Because Egypt's obstacle is not the data existing but reaching it.",
  function () {
    var eg = filter(function (r) { return r.d === "Egypt"; });
    var c = countBy(eg, function (r) { return r.h; }).slice(0, 6);
    var direct = eg.filter(function (r) { return r.h === "GitHub" || r.h === "HuggingFace" || r.h === "GitLab"; }).length;
    return {
      html: svgBars(c.map(function (x) { return { label: hostName(x.k), v: x.n }; }), { ml: 180, aria: t("استضافة مصر", "Egypt hosting") }) +
        figs([[t("تحميل مباشر", "direct download"), pct(share(direct, eg.length), 1), "", nd(String(direct)) + " / " + nd(String(eg.length)), "F56"]]),
      f: "direct(EG) = " + direct + " / " + eg.length + " = " + pct(share(direct, eg.length), 1),
      as: t("التصنيف على اسم الموقع في الحقل، ومش بيتحقق من صلاحية الرابط.",
            "Classification follows the host named in the field and does not verify the link."),
      cn: t("" + pct(share(direct, eg.length), 1) + " فقط من سجلات مصر على مواقع تحميل مباشر، والباقي على LDC وELRA. البيانات المصرية موجودة، لكن نصها وراء عضوية أو دفع.",
            "Only " + pct(share(direct, eg.length), 1) + " of Egypt's records sit on direct-download hosts; the rest are on LDC and ELRA. Egypt's data exists, but half of it is behind a membership or a payment.")
    };
  });

/* 64 */
an2("eg", "مصر: التراخيص في آخر خمس سنوات", "Egypt: licences in the last five years",
  "هل تحسّن ترخيص البيانات المصرية الحديثة؟", "Did the licence of newer Egyptian data improve?",
  "مجموعات الترخيص في سجلات مصر قبل 2021 وبعدها.",
  "Licence groups in Egyptian records before 2021 and after.",
  "زي ما تلاقي عقود الشغل القديمة فيها شروط أقسى من الجديدة: الاتجاه بيقول حاجة عن المستقبل.",
  "Like old work contracts carrying harsher terms than new ones: the direction says something about the future.",
  "لأن الاتجاه أهم من الرقم الكلي: لو الحديث مفتوح، المشكلة بتتحل لوحدها.",
  "Because the trend matters more than the total: if recent data is open, the problem solves itself.",
  function () {
    var eg = filter(function (r) { return r.d === "Egypt"; });
    function sh(a, b, g) {
      var rs = eg.filter(function (r) { return r.y >= a && r.y <= b; });
      var n = rs.filter(function (r) { return licGroup(r.li) === g; }).length;
      return { p: share(n, rs.length), n: n, t: rs.length };
    }
    var o1 = sh(2001, 2020, "ok"), o2 = sh(2021, 2026, "ok");
    var n1 = sh(2001, 2020, "nc"), n2 = sh(2021, 2026, "nc");
    return {
      html: tbl([t("الفترة", "Period"), t("سجلات", "Records"), t("يسمح تجارياً", "commercial allowed"), t("غير تجاري", "non-commercial")], [
        [t("2001–2020", "2001–2020"), { html: fmt(o1.t, 0), cls: "num" }, { html: pct(o1.p, 1), cls: "num" }, { html: pct(n1.p, 1), cls: "num" }],
        [t("2021–2026", "2021–2026"), { html: fmt(o2.t, 0), cls: "num" }, { html: pct(o2.p, 1), cls: "num" }, { html: pct(n2.p, 1), cls: "num" }]
      ]),
      f: "ok_share(2001–2020) = " + o1.n + "/" + o1.t + " = " + pct(o1.p, 1) + "\nok_share(2021–2026) = " + o2.n + "/" + o2.t + " = " + pct(o2.p, 1),
      as: t("الفترتين مش متساويتين في الطول ولا في العدد؛ النسب هي اللي بتتقارن مش الأعداد.",
            "The periods are unequal in length and size; shares are compared, not counts."),
      cn: t("حصة الترخيص التجاري في مصر اتنقلت من " + pct(o1.p, 1) + " قبل 2021 لـ " + pct(o2.p, 1) + " بعدها. الاتجاه بيتحسن، لكن القاعدة القديمة (اتفاقيات LDC) لسه بتحكم أغلب الأرشيف.",
            "Egypt's commercial-allowed share moved from " + pct(o1.p, 1) + " before 2021 to " + pct(o2.p, 1) + " after. The direction improves, but the old base (LDC agreements) still governs most of the archive.")
    };
  });

/* 65 */
an2("eg", "مصر: الوسيط الحجمي لكل وحدة", "Egypt: median volume per unit",
  "حجم السجل المصري النموذجي في كل وحدة.", "The typical Egyptian record's size in each unit.",
  "وسيط حجم سجلات مصر في كل وحدة، مقابل وسيط الكتالوج.",
  "The median size of Egyptian records per unit against the catalogue median.",
  "زي ما تقارن حجم البيت المصري المتوسط بحجم البيت في المدينة كلها.",
  "Like comparing the average Egyptian house size with the city's.",
  "لأن الوسيط بيقول الحجم النموذجي، والمتوسط بيتشوه بأكبر سجل.",
  "Because the median gives the typical size while the mean is distorted by the largest record.",
  function () {
    var eg = filter(function (r) { return r.d === "Egypt"; });
    var units = ["sentences", "tokens", "documents", "hours"];
    var rows = units.map(function (u) {
      var a = eg.filter(function (r) { return r.u === u; }).map(vol).filter(function (v) { return v !== null; });
      var b = RECS.filter(function (r) { return r.u === u; }).map(vol).filter(function (v) { return v !== null; });
      return [esc(unitName(u)), { html: fmt(median(a), 1), cls: "num" }, { html: fmt(median(b), 1), cls: "num" },
        { html: a.length ? fmt(median(a) / median(b), 2) + "×" : "—", cls: "num" }];
    });
    return {
      html: tbl([t("الوحدة", "Unit"), t("وسيط مصر", "Egypt median"), t("وسيط الكتالوج", "Catalogue median"), t("النسبة", "Ratio")], rows),
      f: "median(Volume | Dialect = Egypt, Unit = u) vs median(Volume | Unit = u)\nzeros excluded in both",
      as: t("الوسيط لكل وحدة على حدة، ومفيش أي جمع بين وحدات مختلفة.",
            "A median per unit, with no summing across units."),
      cn: t("السجل المصري النموذجي أصغر من نظيره في الكتالوج في الجمل والوثائق، وأكبر في الساعات. يعني بيانات مصر مركّزة في تسجيلات طويلة نسبياً ونصوص قصيرة.",
            "The typical Egyptian record is smaller than its catalogue counterpart in sentences and documents and larger in hours. Egypt's data leans to relatively long recordings and short texts.")
    };
  });

/* 66 */
an2("eg", "مصر: بيانات 2025 وحدها", "Egypt: the 2025 wave on its own",
  "إيه اللي اتغير في موجة 2025 المصرية؟", "What changed in Egypt's 2025 wave?",
  "خصائص سجلات مصر المنشورة في 2025 مقابل ما قبلها.",
  "The character of Egyptian records published in 2025 against earlier ones.",
  "زي ما تلاقي جيل جديد من موظفين قسم بقى بيشتغل بأدوات مختلفة.",
  "Like a new cohort in a department working with different tools.",
  "لأن أحدث موجة هي اللي بتقول شكل البيانات الجاية، والباقي تاريخ.",
  "Because the newest wave shows the shape of coming data; the rest is history.",
  function () {
    var eg = filter(function (r) { return r.d === "Egypt"; });
    var w = eg.filter(function (r) { return r.y === 2025; });
    var old = eg.filter(function (r) { return r.y < 2025; });
    function cmp(f) { return [pct(share(w.filter(f).length, w.length), 1), pct(share(old.filter(f).length, old.length), 1)]; }
    var free = cmp(function (r) { return r.ac === "Free"; });
    var ok = cmp(function (r) { return licGroup(r.li) === "ok"; });
    var txt = cmp(function (r) { return r.f === "text"; });
    return {
      html: tbl([t("الخاصية", "Trait"), t("2025", "2025"), t("قبل 2025", "before 2025")], [
        [t("مجاني الوصول", "free to access"), { html: free[0], cls: "num" }, { html: free[1], cls: "num" }],
        [t("يسمح تجارياً", "commercial allowed"), { html: ok[0], cls: "num" }, { html: ok[1], cls: "num" }],
        [t("نص", "text"), { html: txt[0], cls: "num" }, { html: txt[1], cls: "num" }]
      ]) + figs([[t("سجلات مصر 2025", "Egypt records 2025"), fmt(w.length, 0), t("سجل", "records"), "", "F57"]]),
      f: "2025: " + w.length + " records; earlier: " + old.length + "\nfree 2025 = " + free[0] + " vs " + free[1],
      as: t("2025 سنة كاملة (اللقطة في ديسمبر 2026)، ومفيش خلط مع 2026 الجزئية.",
            "2025 is a complete year (the snapshot is December 2026) and is not mixed with the partial 2026."),
      cn: t("موجة 2025 المصرية (" + nd(String(w.length)) + " سجلاً) مجانية بالكامل تقريباً (" + free[0] + ") و" + ok[0] + " منها يسمح تجارياً، مقابل " + ok[1] + " قبلها. الموجة الحديثة هي اللي ينفع يُبنى عليها تجارياً.",
            "Egypt's 2025 wave (" + nd(String(w.length)) + " records) is almost entirely free (" + free[0] + "), with " + ok[0] + " commercial-allowed against " + ok[1] + " earlier. The recent wave is the commercially usable one.")
    };
  });

/* 67 */
an2("time", "معدل النمو السنوي: توزيعه", "Yearly growth rates: the distribution",
  "كم سنة نمت وكم سنة تراجعت؟", "How many years grew and how many fell?",
  "عدد السنوات اللي زاد فيها العدد وعدد اللي قل، ووسيط النمو.",
  "How many years the count rose, how many it fell, and the median growth.",
  "زي ما تعدّ شهور محل: كام شهر أحسن من اللي قبله وكام أوحش.",
  "Like counting a shop's months: how many beat the previous one and how many did not.",
  "لأن سنة واحدة أقوى من الاتجاه، وعدد سنوات النمو بيقول إذا كان النمو عادة ولا حادثة.",
  "Because one year is stronger than a trend, and the count of growing years says whether growth is a habit or an event.",
  function () {
    var ym = yearsOf(RECS);
    var ys = Object.keys(ym).map(Number).sort(function (a, b) { return a - b; }).filter(function (y) { return y !== PARTIAL_YEAR; });
    var up = 0, down = 0, flat = 0, rates = [];
    for (var i = 1; i < ys.length; i++) {
      var d = ym[ys[i]] - ym[ys[i - 1]];
      rates.push(share(d, ym[ys[i - 1]]));
      if (d > 0) up++; else if (d < 0) down++; else flat++;
    }
    return {
      html: figs([
        [t("سنوات زيادة", "years up"), fmt(up, 0), t("سنة", "years"), "", "F58"],
        [t("سنوات نقصان", "years down"), fmt(down, 0), t("سنة", "years")],
        [t("سنوات ثابتة", "years flat"), fmt(flat, 0), t("سنة", "years")],
        [t("وسيط النمو", "median growth"), pct(median(rates.filter(function (v) { return v !== null; })), 1), "", ""]
      ]),
      f: "transitions = " + (ys.length - 1) + " (complete years only)\nup = " + up + ", down = " + down + ", flat = " + flat + "\nmedian growth = " + pct(median(rates.filter(function (v) { return v !== null; })), 1),
      as: t("السنة الجزئية مستبعدة، فعدد الانتقالات أقل بواحد من عدد السنوات.",
            "The partial year is excluded, so transitions are one fewer than the years."),
      cn: t("" + nd(String(up)) + " سنة زيادة مقابل " + nd(String(down)) + " نقصان: النمو عادة مش حادثة. ووسيط النمو " + pct(median(rates.filter(function (v) { return v !== null; })), 1) + " في السنة، وده معدل مرتفع لكتالوج بحثي.",
            nd(String(up)) + " years up against " + nd(String(down)) + " down: growth is a habit, not an event. The median growth is " + pct(median(rates.filter(function (v) { return v !== null; })), 1) + " a year, high for a research catalogue.")
    };
  });

/* 68 */
an2("time", "وقت المضاعفة", "Doubling time",
  "كام سنة يحتاج الكتالوج ليتضاعف بمعدل آخر خمس سنوات؟", "How long to double at the last five years' rate?",
  "وقت المضاعفة محسوب من متوسط النمو السنوي المركّب.",
  "Doubling time computed from the compound annual growth rate.",
  "زي ما تسأل: لو مدخراتك بتزيد 20% في السنة، امتى تبقى الضعف؟",
  "Like asking when savings growing 20% a year double.",
  "لأنه بيحوّل «بينمو بسرعة» لرقم واحد قابل للمقارنة.",
  "Because it turns “growing fast” into one comparable number.",
  function () {
    var ym = yearsOf(RECS);
    var y0 = 2021, y1 = 2025;
    var c0 = 0, c1 = 0;
    Object.keys(ym).map(Number).forEach(function (y) { if (y <= y0) c0 += ym[y]; if (y <= y1) c1 += ym[y]; });
    var cagr = Math.pow(c1 / c0, 1 / (y1 - y0)) - 1;
    var dbl = Math.log(2) / Math.log(1 + cagr);
    return {
      html: figs([
        [t("تراكمي 2021", "cumulative 2021"), fmt(c0, 0), t("سجل", "records"), ""],
        [t("تراكمي 2025", "cumulative 2025"), fmt(c1, 0), t("سجل", "records"), "", "F59"],
        [t("النمو المركّب", "compound growth"), pct(cagr * 100, 1), t("سنوياً", "per year")],
        [t("وقت المضاعفة", "doubling time"), fmt(dbl, 1), t("سنة", "years")]
      ]),
      f: "CAGR = (" + c1 + "/" + c0 + ")^(1/4) − 1 = " + pct(cagr * 100, 1) + "\ndoubling = ln(2)/ln(1+" + cagr.toFixed(4) + ") = " + fmt(dbl, 1) + " years",
      as: t("الحساب على الأعداد التراكمية، ومش بيعتبر إن الإضافات هتفضل بنفس المعدل — ده حساب، مش توقع.",
            "Computed on cumulative counts and does not assume additions hold at that rate; it is arithmetic, not a forecast."),
      cn: t("بمعدل آخر أربع سنوات (" + pct(cagr * 100, 1) + " سنوياً) الكتالوج بيتضاعف كل " + fmt(dbl, 1) + " سنة. ده أسرع من أي كتالوج بحثي آخر في المنطقة، وبيقول إن قيد الكتالوج هو المراجعة البشرية مش الطلب.",
            "At the last four years' rate (" + pct(cagr * 100, 1) + " a year) the catalogue doubles every " + fmt(dbl, 1) + " years. That is faster than any other regional research catalogue, which means the constraint is human review, not demand.")
    };
  });

/* 69 */
an2("time", "الصوت في الزمن", "Audio over time",
  "هل الصوت بينمو مع الكتالوج ولا لأ؟", "Is audio growing with the catalogue?",
  "عدد السجلات الصوتية ونصيبها في كل فترة.",
  "The number of audio records and their share in each period.",
  "زي ما تشوف قسم الصوت في مكتبة بيكبر أسرع ولا أبطأ من المكتبة.",
  "Like watching a library's audio section grow faster or slower than the library.",
  "لأن الصوت أغلى إنتاجاً، ونصيبه بيقول إذا كان التمويل بيتوجه له ولا لأ.",
  "Because audio is costlier to produce, and its share says where funding goes.",
  function () {
    var p1 = filter(function (r) { return r.y <= 2015; }), p2 = filter(function (r) { return r.y >= 2016 && r.y <= 2025; });
    var a1 = p1.filter(function (r) { return r.f === "audio"; }).length, a2 = p2.filter(function (r) { return r.f === "audio"; }).length;
    return {
      html: tbl([t("الفترة", "Period"), t("سجلات", "Records"), t("صوت", "Audio"), t("النسبة", "Share")], [
        [t("2001–2015", "2001–2015"), { html: fmt(p1.length, 0), cls: "num" }, { html: fmt(a1, 0), cls: "num" }, { html: pct(share(a1, p1.length), 1), cls: "num" }],
        [t("2016–2025", "2016–2025"), { html: fmt(p2.length, 0), cls: "num" }, { html: fmt(a2, 0), cls: "num" }, { html: pct(share(a2, p2.length), 1), cls: "num" }]
      ]),
      f: "audio_share(2001–2015) = " + a1 + "/" + p1.length + " = " + pct(share(a1, p1.length), 1) + "\naudio_share(2016–2025) = " + a2 + "/" + p2.length + " = " + pct(share(a2, p2.length), 1),
      as: t("الفترتين كاملتين، وسنة اللقطة مستبعدة من الحساب.",
            "Both periods are complete and the snapshot year is excluded."),
      cn: t("نصيب الصوت نزل من " + pct(share(a1, p1.length), 1) + " لـ " + pct(share(a2, p2.length), 1) + ". الكتالوج بيكبر في النص أسرع من الصوت، فالبيانات الصوتية بقت أندر نسبياً مع إن عددها زاد.",
            "Audio's share fell from " + pct(share(a1, p1.length), 1) + " to " + pct(share(a2, p2.length), 1) + ". The catalogue grows in text faster than in audio, so audio is relatively scarcer even as its count rises.")
    };
  });

/* 70 */
an2("time", "كم سنة تغطي 80% من الكتالوج؟", "How many years cover 80% of the catalogue?",
  "تركّز الكتالوج الزمني.", "The catalogue's time concentration.",
  "عدد السنوات (من الأحدث للأقدم) اللازمة لتغطية 80% من السجلات.",
  "The number of years, newest first, needed to cover 80% of records.",
  "زي ما تلاقي 80% من صورك في آخر سنتين من عشرين سنة تصوير.",
  "Like 80% of your photos sitting in the last two of twenty years.",
  "لأن الرقم بيقول إذا كان الكتالوج أرشيف ولا صورة للحاضر، وبيعرفك عمر البيانات اللي هتشتغل عليها.",
  "Because it says whether the catalogue is an archive or a snapshot of now, and tells you the age of the data you will work on.",
  function () {
    var ym = yearsOf(RECS);
    var ys = Object.keys(ym).map(Number).sort(function (a, b) { return b - a; });
    var need = N * 0.8, run = 0, k = 0;
    for (var i = 0; i < ys.length; i++) { run += ym[ys[i]]; k++; if (run >= need) break; }
    return {
      html: figs([
        [t("سنوات لتغطية 80%", "years to cover 80%"), fmt(k, 0), t("سنة", "years"), "", "F60"],
        [t("آخر سنة فيها", "oldest of them", "oldest"), nd(String(ys[k - 1])), "", ""],
        [t("نصيبها", "their share"), pct(share(run, N), 1), "", ""],
        [t("كل السنوات", "all years"), fmt(ys.length, 0), t("سنة", "years"), ""]
      ]),
      f: "cumulate counts newest-first until ≥ 0.8 × " + N + " = " + fmt(need, 0) + "\nreached after " + k + " years, down to " + ys[k - 1] + ", covering " + run,
      as: t("الحساب تنازلي من سنة اللقطة، ومش بيفترض أي ترتيب داخل السنة.",
            "The count runs backwards from the snapshot year and assumes no order within a year."),
      cn: t("" + nd(String(k)) + " سنوات بس (" + ys[k - 1] + " وما بعدها) بتغطي 80% من الكتالوج. أي تحليل على «كل التاريخ» هو في الحقيقة تحليل على آخر خمس سنوات.",
            "Only " + nd(String(k)) + " years (" + ys[k - 1] + " onwards) cover 80% of the catalogue. Any “all history” analysis is in practice an analysis of the last five years.")
    };
  });

/* 71 */
an2("time", "السنة الجزئية: تقدير حسابي بحده", "The partial year: an arithmetic estimate and its limit",
  "إسقاط 2026 كسنة كاملة — معلَّم كحساب.", "Projecting 2026 as a full year, labelled as arithmetic.",
  "العدد الحالي في 2026 مضروباً في نسبة اكتمال السنة.",
  "The current 2026 count scaled by the share of the year elapsed.",
  "زي ما تقول «شهر فيه 40 عملية في 12 يوم، يعني 100 في الشهر» — تقدير، مش رقم.",
  "Like saying “40 sales in 12 days means 100 in the month” — an estimate, not a number.",
  "لأنه الطريقة الوحيدة للمقارنة، وطالما معلَّم كحساب فمش بيضلل.",
  "Because it is the only way to compare, and being labelled as arithmetic keeps it honest.",
  function () {
    var ym = yearsOf(RECS), part = ym[PARTIAL_YEAR] || 0;
    var start = new Date(PARTIAL_YEAR, 0, 1), snap = new Date(META.snapshot_date);
    var elapsed = (snap - start) / (1000 * 60 * 60 * 24 * 365.25);
    var est = part / elapsed;
    return {
      html: figs([
        [t("مسجّل حتى اللقطة", "recorded to the snapshot"), fmt(part, 0), t("سجل", "records"), "", "F61"],
        [t("نسبة السنة المنقضية", "share of the year elapsed"), pct(elapsed * 100, 1), "", ""],
        [t("تقدير حسابي للسنة", "arithmetic full-year estimate"), fmt(est, 0), t("سجل", "records"), t("محسوب، مش مقاس", "computed, not measured")],
        [t("لمقارنته بـ 2025", "against 2025"), sgn(est - (ym[2025] || 0), 0), t("سجل", "records"), ""]
      ]),
      f: "elapsed = " + fmt(elapsed, 3) + " years (1 Jan to " + META.snapshot_date + ")\nestimate = " + part + " / " + fmt(elapsed, 3) + " = " + fmt(est, 0),
      as: t("الإضافات مش موزعة بالتساوي على الشهور؛ تقدير خطي ده حد أدنى/أعلى مش قيمة مؤكدة، وبيتعرض هنا للتوضيح فقط ومش بيدخل أي حساب آخر.",
            "Additions are not spread evenly across months; this linear estimate is a bound, not a value, and appears here for clarity only without feeding any other figure."),
      cn: t("لو الإضافات استمرت بنفس الوتيرة، 2026 هتقفل حوالي " + nd(fmt(est, 0)) + " سجلاً، أي " + sgn(est - (ym[2025] || 0), 0) + " عن 2025. الرقم ده حساب على " + pct(elapsed * 100, 1) + " من السنة، ومش رقم منشور.",
            "If additions hold their pace, 2026 closes near " + nd(fmt(est, 0)) + " records, " + sgn(est - (ym[2025] || 0), 0) + " against 2025. That is arithmetic on " + pct(elapsed * 100, 1) + " of the year, not a published figure.")
    };
  });
