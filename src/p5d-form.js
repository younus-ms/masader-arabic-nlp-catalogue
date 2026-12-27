/* Part 5 of 6 (d): section «الشكل والحجم» / Form and volume. */
sec("form", "الشكل والحجم", "Form and volume");

/* 26 */
an("form", "أشكال البيانات الأربعة", "The four forms of data",
  "عدد ونصيب كل شكل.", "Count and share of each form.",
  E("عدد السجلات في كل شكل من الأشكال الأربعة ونصيبه من الكتالوج.",
    "The number of records in each of the four forms and its share of the catalogue.",
    "زي ما تعدّ أقسام متجر: كتب، أقراص، صور، فيديو. المجموع واحد، والاستخدام مختلف.",
    "Like counting a shop's sections: books, discs, pictures, video. One total, four uses.",
    "لأن الشكل بيحدد الأدوات: مشروع نص مش هيستفيد من ألف ساعة صوت.",
    "Because the form decides the tooling: a text project gains nothing from a thousand audio hours."),
  function () {
    var c = countBy(RECS, function (r) { return r.f; });
    return {
      html: splitBar(c.map(function (x, i) { return { label: formName(x.k), v: x.n, color: COLORS[i % COLORS.length] }; })) +
        tbl([t("الشكل", "Form"), t("سجلات", "Records"), t("النسبة", "Share")],
          c.map(function (x) { return [esc(formName(x.k)), { html: fmt(x.n, 0), cls: "num" }, { html: pct(share(x.n, N), 1), cls: "num" }]; })),
      f: "count(Form = f) for f in text, audio, images, videos\nsum = " + c.reduce(function (s, x) { return s + x.n; }, 0) + " = " + N,
      as: t("السجل بياخد شكلاً واحداً فقط، فالمجموع بيساوي عدد السجلات بالضبط.",
            "Each record takes exactly one form, so the parts add to the record count exactly."),
      cn: t("النص " + pct(share(pick(c, "text"), N), 1) + "، الصوت " + pct(share(pick(c, "audio"), N), 1) + "، والصور والفيديو معاً " + pct(share(pick(c, "images") + pick(c, "videos"), N), 1) + ". الكتالوج كتالوج نصوص في الأساس.",
            "Text is " + pct(share(pick(c, "text"), N), 1) + ", audio " + pct(share(pick(c, "audio"), N), 1) + ", and images plus video together " + pct(share(pick(c, "images") + pick(c, "videos"), N), 1) + ". The catalogue is primarily a text catalogue.")
    };
  });

/* 27 */
an("form", "ساعات الصوت: الحجم الكلي", "Audio hours: the total",
  "مجموع الساعات وأكبر خمسة سجلات.", "The total hours and the five largest records.",
  E("مجموع حقل الحجم لكل السجلات اللي وحدتها «ساعات»، وأكبر السجلات.",
    "The sum of Volume for every record whose unit is hours, and the largest records.",
    "زي ما تجمع ساعات تسجيل في استوديو واحد: الوحدة موحّدة، فالجمع صحيح.",
    "Like adding recording hours in one studio: the unit is uniform, so the sum is valid.",
    "لأن ده الرقم اللي بيتقارن بيه أي مشروع صوت باحتياجه.",
    "Because this is the figure any speech project compares its need against."),
  function () {
    var h = filter(function (r) { return r.u === "hours"; });
    var s = sumUnit(RECS, "hours");
    var top = h.slice().sort(function (a, b) { return (vol(b) || 0) - (vol(a) || 0); }).slice(0, 5);
    return {
      html: figs([
        [t("إجمالي الساعات", "total hours"), fmt(s.sum, 0), t("ساعة", "hours"), nd(String(s.n)) + " " + t("سجلاً", "records"), "F27"],
        [t("متوسط السجل", "mean per record"), fmt(s.sum / s.n, 0), t("ساعة", "hours"), ""],
        [t("وسيط السجل", "median record"), fmt(median(h.map(vol).filter(function (v) { return v !== null; })), 1), t("ساعة", "hours"), ""],
        [t("أكبر سجل", "largest record"), fmt(vol(top[0]), 0), t("ساعة", "hours"), esc(top[0].n) + " · " + top[0].y]
      ]) + tbl([t("السجل", "Record"), t("السنة", "Year"), t("الساعات", "Hours"), t("اللهجة", "Dialect")],
        top.map(function (r) { return [esc(r.n), { html: nd(String(r.y)), cls: "num" }, { html: fmt(vol(r), 1), cls: "num" }, esc(dialectName(r.d))]; })),
      f: "hours_total = Σ Volume where Unit = hours = " + fmt(s.sum, 1) + "\nmean = " + fmt(s.sum, 1) + " / " + s.n + " = " + fmt(s.sum / s.n, 1) + "\nmedian = " + fmt(median(h.map(vol).filter(function (v) { return v !== null; })), 1),
      as: t("الجمع داخل وحدة واحدة فقط. السجلات الصوتية المعلنة بالجمل أو التوكن مستبعدة تماماً، فالإجمالي أقل من الحقيقة ولا يمكن أن يكون أكثر.",
            "The sum stays inside one unit. Audio records declared in sentences or tokens are excluded entirely, so the total is a floor, never an overstatement."),
      cn: t("إجمالي " + nd(fmt(s.sum, 0)) + " ساعة صوت في الكتالوج، والوسيط " + fmt(median(h.map(vol).filter(function (v) { return v !== null; })), 1) + " ساعة فقط: التوزيع منحرف بشدة، وأكبر خمسة سجلات بتغطي أغلب الساعات.",
            "The catalogue holds " + nd(fmt(s.sum, 0)) + " audio hours with a median of only " + fmt(median(h.map(vol).filter(function (v) { return v !== null; })), 1) + " hours: the distribution is heavily skewed, and the five largest records carry most of the hours.")
    };
  });

/* 28 */
an("form", "التوكنات: رقم ضخم بمعنى محدود", "Tokens: a huge number with a narrow meaning",
  "مجموع التوكنات وأكبر خمسة سجلات.", "The token total and the five largest records.",
  E("مجموع حقل الحجم للسجلات اللي وحدتها «توكن»، وأكبر السجلات.",
    "The sum of Volume for records whose unit is tokens, and the largest records.",
    "زي ما تقول «مليار كلمة» من غير ما تقول مين عدّها: الرقم كبير، والعدّ مختلف من عدّاد لعدّاد.",
    "Like saying “a billion words” without saying who counted: the number is big and every counter differs.",
    "لأن التوكن مش وحدة موحّدة بين السجلات؛ كل سجل اتعدّ بمقطّع مختلف.",
    "Because a token is not a uniform unit across records; each was counted by a different tokenizer."),
  function () {
    var tk = filter(function (r) { return r.u === "tokens"; });
    var s = sumUnit(RECS, "tokens");
    var top = tk.slice().sort(function (a, b) { return (vol(b) || 0) - (vol(a) || 0); }).slice(0, 5);
    return {
      html: figs([
        [t("إجمالي التوكنات", "total tokens"), fmt(s.sum, 0), "", nd(String(s.n)) + " " + t("سجلاً", "records"), "F28"],
        [t("أكبر سجل", "largest record"), fmt(vol(top[0]), 0), "", esc(top[0].n) + " · " + top[0].y],
        [t("نصيب أكبر 5", "top 5 share"), pct(share(top.reduce(function (a, r) { return a + (vol(r) || 0); }, 0), s.sum), 1), "", ""],
        [t("وسيط السجل", "median record"), fmt(median(tk.map(vol).filter(function (v) { return v !== null; })), 0), "", t("توكن", "tokens")]
      ]),
      f: "tokens_total = Σ Volume where Unit = tokens = " + fmt(s.sum, 0) +
        "\ntop5_share = " + fmt(top.reduce(function (a, r) { return a + (vol(r) || 0); }, 0), 0) + " / " + fmt(s.sum, 0) + " = " + pct(share(top.reduce(function (a, r) { return a + (vol(r) || 0); }, 0), s.sum), 1),
      as: t("التوكنات مش قابلة للجمع بدقة بين سجلات مختلفة: كل سجل عدّها بمقطّع مختلف، فالمجموع ترتيب حجم مش قياس.",
            "Tokens are not precisely summable across records: each used its own tokenizer, so the total is an order of magnitude, not a measurement."),
      cn: t("الرقم الضخم (" + fmt(s.sum, 0) + " توكن) بيتحدد بأربعة أو خمسة سجلات ويب فقط. الوسيط " + fmt(median(tk.map(vol).filter(function (v) { return v !== null; })), 0) + " توكن، فالفرق بين الويب وباقي البيانات هو كل الحكاية.",
            "The huge total (" + fmt(s.sum, 0) + " tokens) is set by four or five web-crawl records. The median is " + fmt(median(tk.map(vol).filter(function (v) { return v !== null; })), 0) + " tokens, so the gap between web text and everything else is the whole story.")
    };
  });

/* 29 */
an("form", "ليه مش بنجمع الوحدات مع بعض؟", "Why the units are never summed together",
  "توزيع الوحدات السبعة ووسيط الحجم في كل وحدة.", "The seven units and the median volume inside each.",
  E("عدد السجلات في كل وحدة، ووسيط الحجم لكل وحدة على حدة.",
    "The number of records per unit and the median volume inside each unit.",
    "زي ما تجمع أمتار مع كيلوجرامات: العملية الحسابية شغالة، والنتيجة بلا معنى.",
    "Like adding metres to kilograms: the arithmetic runs, the result means nothing.",
    "لأن كل رقم إجمالي في البرنامج لازم يبقى داخل وحدة واحدة، وإلا يبقى رقم مزخرف.",
    "Because every total in this app must stay inside one unit, or it is decoration."),
  function () {
    var c = countBy(RECS, function (r) { return r.u; });
    var rows = c.map(function (x) {
      var rs = RECS.filter(function (r) { return r.u === x.k; });
      var vs = rs.map(vol).filter(function (v) { return v !== null; });
      return [esc(unitName(x.k)), { html: fmt(x.n, 0), cls: "num" }, { html: fmt(median(vs), 1), cls: "num" },
        { html: fmt(Math.max.apply(null, vs), 0), cls: "num" }];
    });
    return {
      html: tbl([t("الوحدة", "Unit"), t("سجلات", "Records"), t("وسيط الحجم", "Median volume"), t("أكبر حجم", "Largest")], rows) +
        cap(t("كل صف وحدة مستقلة. مفيش صف «الإجمالي» لأن مفيش إجمالي ممكن بين جملة وساعة.",
              "Each row is an independent unit. There is no total row because no total exists between a sentence and an hour.")),
      f: "units = " + c.length + "\nsum(records) = " + c.reduce(function (s, x) { return s + x.n; }, 0) + " = " + N + " (records, not volumes)",
      as: t("الوسيط محسوب بعد استبعاد الأصفار المنشورة، لأن الصفر مش قياس حجم.",
            "Medians exclude the published zeros, because a zero is not a volume measurement."),
      cn: t("الوحدات سبعة، والجمل والوثائق والتوكنات بتغطي أغلب السجلات. أي جدول بيجمعهم في عمود واحد غلط، وده اللي البرنامج بيتجنّبه صريحاً.",
            "There are seven units, and sentences, documents and tokens cover most records. Any table adding them into one column is wrong, which this app avoids explicitly.")
    };
  });

/* 30 */
an("form", "الأصفار المنشورة: خمسة سجلات", "The published zeros: five records",
  "السجلات اللي حجمها صفر، وأثرها على المتوسط.", "Records with a zero volume, and their effect on the mean.",
  E("عدد السجلات اللي حقل الحجم فيها صفر بالحرف، وأثر استبعادها.",
    "The number of records whose Volume field is literally zero, and the effect of excluding them.",
    "زي لافتة «الوزن 0 كجم» على شحنة: مش شحنة خفيفة، دي خانة فاضية.",
    "Like a label reading “0 kg” on a parcel: not a light parcel, an empty field.",
    "لأن خمسة أصفار في 1164 سجلاً مش هتقلب الدنيا، لكنها بتخرّب أي متوسط حجم لو دخلت الجمع.",
    "Because five zeros among 1164 records will not move the world, but they spoil any volume average that includes them."),
  function () {
    var z = filter(function (r) { return r.v === 0; });
    var sen = filter(function (r) { return r.u === "sentences"; });
    var withZ = sen.reduce(function (s, r) { return s + (r.v || 0); }, 0) / sen.length;
    var noZ = sen.filter(function (r) { return r.v !== 0; });
    var noZmean = noZ.reduce(function (s, r) { return s + (r.v || 0); }, 0) / noZ.length;
    return {
      html: tbl([t("السجل", "Record"), t("السنة", "Year"), t("الوحدة", "Unit"), t("الاستخدام في البرنامج", "Use in this app")],
        z.map(function (r) { return [esc(r.n), { html: nd(String(r.y)), cls: "num" }, esc(unitName(r.u)), t("فراغ، مش صفر", "gap, not zero")]; })) +
        figs([
          [t("سجلات بصفر", "records at zero"), fmt(z.length, 0), t("سجل", "records"), "", "F29"],
          [t("متوسط الجمل مع الأصفار", "sentences mean with zeros"), fmt(withZ, 0), t("جملة", "sentences"), ""],
          [t("متوسط الجمل بدونها", "sentences mean without them"), fmt(noZmean, 0), t("جملة", "sentences"), "", "F30"]
        ]),
      f: "zeros = count(Volume = 0) = " + z.length + "\nmean_without = " + fmt(noZmean, 0) + " vs mean_with = " + fmt(withZ, 0),
      as: t("الصفر بيتعامل كفراغ لأن سجلاً بصفر جملة أو صفر ساعة مش سجل، والوحدة نفسها بتقول إن الرقم مش مقاس.",
            "A zero is treated as a gap because a dataset of zero sentences or zero hours is not a dataset, and the unit itself says the figure was never measured."),
      cn: t("خمسة سجلات (" + esc(z.map(function (r) { return r.n; }).join(", ")) + ") حجمها صفر. البرنامج بيستبعدها من كل متوسط وجمع، وبيسجلها هنا باسمها.",
            "Five records (" + esc(z.map(function (r) { return r.n; }).join(", ")) + ") carry a zero. The app excludes them from every mean and sum, and names them here.")
    };
  });

/* 31 */
an("form", "بيانات جاهزة للتقسيم", "Data with ready splits",
  "نصيب السجلات اللي فيها تقسيم تدريب/اختبار.", "The share of records shipping train/test splits.",
  E("عدد السجلات اللي فيها تقسيم جاهز، ونصيبها من كل شكل.",
    "The number of records with ready splits and their share within each form.",
    "زي امتحان جاهز بتوزيع درجات: بيوفر وقت، وبيلزمك بتوزيع حد تاني.",
    "Like a ready-made exam with a mark scheme: saves time, commits you to someone else's distribution.",
    "لأن التقسيم الجاهز بيسمح بمقارنة نتائجك بالورقة الأصلية، والتقسيم بنفسك بيمنعها.",
    "Because a ready split lets you compare with the original paper's numbers, and your own split does not."),
  function () {
    var sp = filter(function (r) { return r.sp; });
    var forms = ["text", "audio", "images", "videos"];
    return {
      html: figs([
        [t("فيها تقسيم", "with splits"), fmt(sp.length, 0), t("سجل", "records"), pct(share(sp.length, N), 1), "F31"]
      ]) + tbl([t("الشكل", "Form"), t("فيها تقسيم", "with splits"), t("إجمالي الشكل", "form total"), t("النسبة", "Share")],
        forms.map(function (f) {
          var a = sp.filter(function (r) { return r.f === f; }).length;
          var b = RECS.filter(function (r) { return r.f === f; }).length;
          return [esc(formName(f)), { html: fmt(a, 0), cls: "num" }, { html: fmt(b, 0), cls: "num" }, { html: pct(share(a, b), 1), cls: "num" }];
        })),
      f: "with_splits = " + sp.length + " / " + N + " = " + pct(share(sp.length, N), 1),
      as: t("«تقسيم» مش معناه إن التقسيم مطابق للمعيار الرسمي؛ الحقل بولياني ومش بيوصف التقسيم.",
            "A split does not mean the split matches any standard; the field is boolean and does not describe it."),
      cn: t("" + pct(share(sp.length, N), 1) + " من السجلات فيها تقسيم جاهز. الباقي محتاج تقسيم من عندك، وده شغل حقيقي قبل أي تدريب.",
            pct(share(sp.length, N), 1) + " of records ship a ready split. The rest need one of your own, which is real work before any training.")
    };
  });

/* 32 */
an("form", "العيّنات: بيانات جزئية", "Samples: partial data",
  "السجلات المعلنة كعيّنة جزئية.", "Records declared as partial samples.",
  E("عدد السجلات اللي حقل «جزئي» فيها نعم، ونصيبها من كل شكل.",
    "The number of records whose Partial field is yes, and their share within each form.",
    "زي عيّنة عطر مجانية: بتعرف الرايحة، ومش هتعطرك شهر.",
    "Like a free perfume sample: you learn the smell, it will not last a month.",
    "لأن حجم السجل في الكتالوج ممكن يكون حجم العيّنة مش حجم البيانات الأصلية.",
    "Because a record's volume in the catalogue may be the sample's, not the original's."),
  function () {
    var pa = filter(function (r) { return r.pa; });
    var forms = ["text", "audio", "images", "videos"];
    return {
      html: figs([
        [t("عيّنات جزئية", "partial samples"), fmt(pa.length, 0), t("سجل", "records"), pct(share(pa.length, N), 1), "F32"]
      ]) + tbl([t("الشكل", "Form"), t("جزئي", "partial"), t("إجمالي الشكل", "form total"), t("النسبة", "Share")],
        forms.map(function (f) {
          var a = pa.filter(function (r) { return r.f === f; }).length;
          var b = RECS.filter(function (r) { return r.f === f; }).length;
          return [esc(formName(f)), { html: fmt(a, 0), cls: "num" }, { html: fmt(b, 0), cls: "num" }, { html: pct(share(a, b), 1), cls: "num" }];
        })),
      f: "partial = " + pa.length + " / " + N + " = " + pct(share(pa.length, N), 1),
      as: t("الحقل بيقول إن المنشور جزء، ومش بيقول الجزء ده كام في المية من الأصل.",
            "The field says the release is a part, and does not say what share of the original it is."),
      cn: t("" + nd(String(pa.length)) + " سجلاً جزئي (" + pct(share(pa.length, N), 1) + "). أي حساب حجم بيستخدم أرقام الكتالوج لازم يعرف إن دي عيّنات، فالرقم بيقلّل الحقيقة مش بيبالغ.",
            nd(String(pa.length)) + " records are partial (" + pct(share(pa.length, N), 1) + "). Any volume figure taken from the catalogue must know these are samples, so the number understates rather than overstates.")
    };
  });
