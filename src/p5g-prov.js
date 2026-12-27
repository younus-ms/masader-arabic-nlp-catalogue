/* Part 5 of 6 (g): section «الجهات والنشر» / Providers and publishing. */
sec("prov", "الجهات والنشر", "Providers and publishing");

/* 48 */
an("prov", "أكبر الجهات المنتجة", "The largest producing bodies",
  "أكبر عشرة مزوّدين ونصيبهم.", "The ten largest providers and their share.",
  E("عدد السجلات لكل مزوّد بيانات، وأكبر مزوّد ونصيبه.",
    "The number of records per data provider, the largest provider and its share.",
    "زي ما تلاقي أغلب الكتب في مكتبة من دار نشر واحدة: المكتبة متنوعة شكلاً، مش حقيقة.",
    "Like most books in a library coming from one publisher: varied in appearance, not in fact.",
    "لأن التركّز بيقول إن الكتالوج بيعتمد على مصدر واحد، وده بيحدد مخاطرة التغطية.",
    "Because concentration means the catalogue leans on one source, which sets the coverage risk."),
  function () {
    var c = countBy(RECS, function (r) { return r.p; });
    var top = c[0];
    var ldc = pick(c, "LDC");
    return {
      html: svgBars(c.slice(0, 10).map(function (x) { return { label: x.k, v: x.n, color: x.k === "LDC" ? COLORS[2] : COLORS[0] }; }), { ml: 210, aria: t("أكبر المزوّدين", "largest providers") }) +
        figs([
          [t("أكبر مزوّد", "largest provider"), esc(top.k), "", fmt(top.n, 0) + " " + t("سجل", "records"), "F44"],
          [t("نصيبه", "its share"), pct(share(top.n, N), 1), "", ""],
          [t("مزوّدون مختلفون", "distinct providers"), fmt(c.length, 0), t("مزوّد", "providers"), ""]
        ]),
      f: "count(Provider ∋ p), top 10\nLDC = " + ldc + ", distinct providers = " + c.length,
      as: t("السجل ممكن يكون له أكثر من مزوّد، فالمجموع أكبر من عدد السجلات؛ و«مؤسسات متعددة» قيمة واحدة في الحقل مش عدة جهات.",
            "A record may name several providers, so the total exceeds the record count; and “multiple institutions” is one value in the field, not several bodies."),
      cn: t("LDC أكبر مزوّد (" + nd(String(ldc)) + " سجلاً، " + pct(share(ldc, N), 1) + ")، وبعده «مؤسسات متعددة». جزء كبير من الكتالوج مصدره مؤسسة واحدة.",
            "The LDC is the largest provider (" + nd(String(ldc)) + " records, " + pct(share(ldc, N), 1) + "), followed by “multiple institutions”. A large part of the catalogue comes from one organisation.")
    };
  });

/* 49 */
an("prov", "«مؤسسات متعددة»: جهة مش معروفة", "“Multiple institutions”: a body that is not one",
  "السجلات اللي مزوّدها «مؤسسات متعددة».", "Records whose provider is “multiple institutions”.",
  E("عدد السجلات اللي حقل مزوّدها «مؤسسات متعددة»، ونصيبها.",
    "The number of records whose provider field reads “multiple institutions”, and its share.",
    "زي ما تكتب على ظرف «من أحد الأقارب»: الرسالة وصلت، والمرسل مجهول.",
    "Like addressing an envelope “from a relative”: the letter arrived, the sender is unknown.",
    "لأن أي تحليل «مين بيصنع البيانات» لازم يستبعد الرقم ده أو يسميه، وإلا هيحسبه جامعة واحدة.",
    "Because any analysis of who makes the data must exclude or name this figure, or it will count it as one university."),
  function () {
    var m = filter(function (r) { return (r.p || []).indexOf("Multiple Institutions") >= 0; });
    var withOne = m.filter(function (r) { return (r.p || []).length === 1; }).length;
    return {
      html: figs([
        [t("«مؤسسات متعددة»", "multiple institutions"), fmt(m.length, 0), t("سجل", "records"), pct(share(m.length, N), 1), "F45"],
        [t("وهي مزوّدها الوحيد", "as its only provider"), fmt(withOne, 0), t("سجل", "records"), pct(share(withOne, m.length), 1) + " " + t("منها", "of them")]
      ]) + cap(t("السجلات دي مش منسوبة لأي جهة بعينها، فمش داخلة في أي تحليل جهة، ومش محسوبة لمصر ولا لأي دولة.",
              "These records name no specific body, so they enter no institutional analysis and count for no country.")),
      f: "multiple = " + m.length + " (" + pct(share(m.length, N), 1) + ")\nas only provider = " + withOne,
      as: t("القيمة دي في الحقل نفسه، ومش قابلة للتفكيك من الكتالوج؛ مش هنخمّن الجهات.",
            "This value sits in the field itself and cannot be broken down from the catalogue; the bodies are not guessed here."),
      cn: t("" + nd(String(m.length)) + " سجلاً (" + pct(share(m.length, N), 1) + ") مزوّدها «مؤسسات متعددة». لو حُسبت كجهة واحدة كانت هتبقى تاني أكبر مزوّد في الكتالوج، وده غلط صريح.",
            nd(String(m.length)) + " records (" + pct(share(m.length, N), 1) + ") name “multiple institutions”. Counted as one body it would rank second among providers, which is plainly wrong.")
    };
  });

/* 50 */
an("prov", "سجلات بدون مزوّد", "Records with no provider",
  "السجلات اللي حقل المزوّد فيها فاضي.", "Records whose provider field is empty.",
  E("عدد السجلات اللي مفيش لها مزوّد معلن، ونصيبها في السنوات الأخيرة.",
    "The number of records with no declared provider, and its share in recent years.",
    "زي كتاب من غير اسم ناشر على الغلاف: الكتاب موجود، ومين وراه مش معروف.",
    "Like a book with no publisher on the cover: the book exists, who stands behind it is not known.",
    "لأن الفراغ ده بيقلل عدد السجلات القابلة للنسبة لجهة، وبيخلي أي تحليل جهات أقل تمثيلاً.",
    "Because this gap shrinks the records attributable to a body, making any institutional analysis less representative."),
  function () {
    var empty = filter(function (r) { return !(r.p || []).length; });
    var recent = filter(function (r) { return r.y >= 2021 && r.y <= 2025; });
    var recentEmpty = recent.filter(function (r) { return !(r.p || []).length; });
    return {
      html: figs([
        [t("بدون مزوّد", "no provider"), fmt(empty.length, 0), t("سجل", "records"), pct(share(empty.length, N), 1), "F46"],
        [t("في 2021–2025", "in 2021–2025"), pct(share(recentEmpty.length, recent.length), 1), "", nd(String(recentEmpty.length)) + " / " + nd(String(recent.length))]
      ]),
      f: "empty_provider = " + empty.length + " / " + N + " = " + pct(share(empty.length, N), 1) + "\nrecent = " + recentEmpty.length + " / " + recent.length + " = " + pct(share(recentEmpty.length, recent.length), 1),
      as: t("الفراغ مش صفر: معناه إن الحقل لم يُملأ، ومش معناه إن البيانات بلا مصدر.",
            "An empty field is not a zero: it means the field was not filled, not that the data has no source."),
      cn: t("" + nd(String(empty.length)) + " سجلاً (" + pct(share(empty.length, N), 1) + ") بدون مزوّد، والنسبة بتزيد في السنوات الأخيرة (" + pct(share(recentEmpty.length, recent.length), 1) + "). جودة التسجيل بتقل مع النمو.",
            nd(String(empty.length)) + " records (" + pct(share(empty.length, N), 1) + ") carry no provider, and the share rises in recent years (" + pct(share(recentEmpty.length, recent.length), 1) + "). Logging quality falls as the catalogue grows.")
    };
  });

/* 51 */
an("prov", "أين نُشرت الأوراق؟", "Where the papers were published",
  "توزيع نوع المنبر: مؤتمر، مجلة، ورشة، preprint.", "The venue type split: conference, journal, workshop, preprint.",
  E("عدد السجلات لكل نوع منبر نشر.",
    "The number of records per venue type.",
    "زي ما تعرف إن معظم أبحاث قسم ما اتنشرت في مؤتمرات مش مجلات: ده بيقول مستوى التدقيق.",
    "Like finding a department's papers went to conferences rather than journals: it says something about the review level.",
    "لأن نوع المنبر بيرتبط بمستوى المراجعة، وده بيفرق في الثقة بجودة البيانات.",
    "Because the venue type tracks the review level, which bears on how far the data can be trusted."),
  function () {
    var c = countBy(RECS, function (r) { return r.vt; });
    var conf = pick(c, "conference"), jr = pick(c, "journal"), pre = pick(c, "preprint");
    return {
      html: splitBar(c.map(function (x, i) { return { label: x.k, v: x.n, color: COLORS[i % COLORS.length] }; })) +
        tbl([t("نوع المنبر", "Venue type"), t("سجلات", "Records"), t("النسبة", "Share")],
          c.map(function (x) { return [esc(x.k), { html: fmt(x.n, 0), cls: "num" }, { html: pct(share(x.n, N), 1), cls: "num" }]; })),
      f: "conference = " + conf + " (" + pct(share(conf, N), 1) + "), journal = " + jr + " (" + pct(share(jr, N), 1) + "), preprint = " + pre + " (" + pct(share(pre, N), 1) + ")",
      as: t("قيمة «other» بتجمع كل ما لم يُصنّف، فمش منبر واحد ولا مستوى مراجعة واحد.",
            "The value “other” lumps everything unclassified, so it is neither one venue nor one review level."),
      cn: t("المؤتمرات " + pct(share(conf, N), 1) + " والمجلات " + pct(share(jr, N), 1) + " والـ preprint " + pct(share(pre, N), 1) + ". ثلث الكتالوج تقريباً في «other»، يعني بلا تصنيف منبر.",
            "Conferences take " + pct(share(conf, N), 1) + ", journals " + pct(share(jr, N), 1) + " and preprints " + pct(share(pre, N), 1) + ". About a third sits in “other”, meaning no venue class at all.")
    };
  });

/* 52 */
an("prov", "عدد المؤسسات في انتماءات المؤلفين", "Institutions in author affiliations",
  "عدد الانتماءات المختلفة وأكبرها.", "The number of distinct affiliations and the largest.",
  E("عدد الانتماءات المختلفة وأكبر خمسة انتماءات.",
    "The number of distinct affiliations and the five largest.",
    "زي ما تعدّ أسماء الجامعات على أغلفة الأوراق: بيوريك مين بيعمل البحث فعلاً.",
    "Like counting university names on paper covers: it shows who actually does the research.",
    "لأن الانتماء هو الطريق التاني لكشف العمل المصري غير المكتوب بلهجته.",
    "Because affiliation is the second route to Egyptian work not written in its dialect."),
  function () {
    var c = countBy(RECS, function (r) { return r.aff; });
    var rows = filter(function (r) { return (r.aff || []).length; });
    var cairo = pick(c, "Cairo University");
    return {
      html: figs([
        [t("انتماءات مختلفة", "distinct affiliations"), fmt(c.length, 0), t("انتماء", "affiliations"), ""],
        [t("سجلات لها انتماء", "records with an affiliation"), fmt(rows.length, 0), t("سجل", "records"), pct(share(rows.length, N), 1), "F47"],
        [t("أكبر انتماء", "largest affiliation"), esc(c[0] ? c[0].k : "—"), "", c[0] ? fmt(c[0].n, 0) + " " + t("سجل", "records") : ""],
        [t("جامعة القاهرة", "Cairo University"), fmt(cairo, 0), t("سجل", "records"), ""]
      ]) + svgBars(c.slice(0, 8).map(function (x) { return { label: x.k, v: x.n }; }), { ml: 240, aria: t("الانتماءات", "affiliations") }),
      f: "distinct affiliations = " + c.length + "\nlargest = " + (c[0] ? c[0].k : "—") + " (" + (c[0] ? c[0].n : 0) + ")",
      as: t("الأسماء مكتوبة كما كتبها المساهمون، فممكن يكون نفس الاسم بصيغتين (زي «Nile University» و«Nile university») وده مش موحّد في الحساب.",
            "Names appear as contributors wrote them, so one institution can carry two spellings (for example “Nile University” and “Nile university”) and is not merged here."),
      cn: t("" + nd(String(c.length)) + " انتماءً مختلفاً، وأكبر انتماء هو " + esc(c[0] ? c[0].k : "—") + " بـ " + (c[0] ? nd(String(c[0].n)) : "—") + " سجلاً. جامعة القاهرة تظهر في " + nd(String(cairo)) + " سجلاً.",
            nd(String(c.length)) + " distinct affiliations, the largest being " + esc(c[0] ? c[0].k : "—") + " with " + (c[0] ? nd(String(c[0].n)) : "—") + " records. Cairo University appears in " + nd(String(cairo)) + ".")
    };
  });

/* 53 */
an("prov", "بيانات مبنية على بيانات", "Data built on data",
  "السجلات اللي بتعلن أنها مشتقة من سجلات أخرى.", "Records declaring they derive from other data.",
  E("عدد السجلات اللي حقل «مشتق من» فيها غير فاضي، ونصيبها.",
    "The number of records whose “derived from” field is non-empty, and its share.",
    "زي وصفة بتقول «من كتاب تاني»: الطبخة جديدة، والأصل معروف.",
    "Like a recipe citing another book: the dish is new, the source is known.",
    "لأن السلاسل المشتقة بتعني أن عدد السجلات بيبالغ في تنوع البيانات الحقيقية.",
    "Because derivation chains mean the record count overstates the variety of actual data."),
  function () {
    var der = filter(function (r) { return (r.df || 0) > 0; });
    return {
      html: figs([
        [t("سجلات مشتقة", "derived records"), fmt(der.length, 0), t("سجل", "records"), pct(share(der.length, N), 1), "F48"],
        [t("سجلات مستقلة", "independent records"), fmt(N - der.length, 0), t("سجل", "records"), pct(share(N - der.length, N), 1)]
      ]),
      f: "derived = " + der.length + " / " + N + " = " + pct(share(der.length, N), 1),
      as: t("الحقل بيسجّل أصل السجل حسب إعلان المساهم، ومش بيفكك سلسلة كاملة، فسجل مشتق من سجل مشتق مش بيبان.",
            "The field records the stated origin and does not unroll a full chain, so a record derived from a derived record does not show."),
      cn: t("" + pct(share(der.length, N), 1) + " من السجلات مشتقة من بيانات أخرى. جزء كبير من «التنوع» في الكتالوج هو إعادة استخدام، مش مصادر جديدة.",
            pct(share(der.length, N), 1) + " of records derive from other data. A good part of the catalogue's “variety” is reuse, not new sourcing.")
    };
  });
