/* Part 7 (b): extra analyses — language, script, form and volume (72 onward). */

/* 72 */
an2("lang", "الكتابة × الشكل", "Script by form",
  "أي شكل بيستخدم أي حروف؟", "Which form uses which script?",
  "تقاطع نظام الكتابة مع شكل البيانات.",
  "The cross-tab of writing system and form.",
  "زي ما تلاقي كل تسجيلات الفيديو مكتوبة بحروف لاتينية في العنوان: ارتباط مش صدفة.",
  "Like finding every video record titled in Latin letters: a link, not a coincidence.",
  "لأنه بيقول أي شكل محتاج تحويل حروف قبل المعالجة.",
  "Because it shows which form needs script conversion before processing.",
  function () {
    var forms = ["text", "audio", "images", "videos"];
    var rows = forms.map(function (f) {
      var rs = RECS.filter(function (r) { return r.f === f; });
      var lat = rs.filter(function (r) { return r.sc !== "Arab"; }).length;
      return [esc(formName(f)), { html: fmt(rs.length, 0), cls: "num" }, { html: fmt(lat, 0), cls: "num" }, { html: pct(share(lat, rs.length), 1), cls: "num" }];
    });
    return {
      html: tbl([t("الشكل", "Form"), t("سجلات", "Records"), t("غير عربي الحروف", "non-Arabic script"), t("النسبة", "Share")], rows),
      f: "share(Script ≠ Arab | Form = f) for the four forms",
      as: t("الحقل بيوصف حروف النص المصاحب، ومش بالضرورة حروف المحتوى الصوتي أو المصور.",
            "The field describes the script of the accompanying text, not necessarily of audio or image content."),
      cn: t("السجلات غير العربية الحروف بتتركّز في النص والصوت، والصور والفيديو أقل. أي خط معالجة لازم يبدأ بفحص الحروف مش بافتراض العربي.",
            "Non-Arabic-script records concentrate in text and audio, with fewer in images and video. Any processing line must check the script rather than assume Arabic.")
    };
  });

/* 73 */
an2("lang", "الفصحى في الصوت مقابل النص", "Standard Arabic in audio against text",
  "هل الصوت فصحى أكتر من النص؟", "Is audio more standard than text?",
  "نصيب الفصحى المعاصرة في السجلات الصوتية مقابل النصية.",
  "The modern-standard share in audio records against text records.",
  "زي ما تلاقي الأخبار التلفزيونية بفصحى والتعليقات بلهجة: الوسيط بيحدد اللغة.",
  "Like TV news in standard Arabic and comments in dialect: the medium sets the register.",
  "لأن نموذج ASR على الفصحى مش هيفهم اللهجة، والعكس.",
  "Because an ASR model on standard Arabic will not follow dialect, or the reverse.",
  function () {
    var a = RECS.filter(function (r) { return r.f === "audio"; });
    var tx = RECS.filter(function (r) { return r.f === "text"; });
    var am = a.filter(function (r) { return r.d === "Modern Standard Arabic"; }).length;
    var tm = tx.filter(function (r) { return r.d === "Modern Standard Arabic"; }).length;
    return {
      html: figs([
        [t("الفصحى في الصوت", "standard in audio"), pct(share(am, a.length), 1), "", nd(String(am)) + " / " + nd(String(a.length)), "F62"],
        [t("الفصحى في النص", "standard in text"), pct(share(tm, tx.length), 1), "", nd(String(tm)) + " / " + nd(String(tx.length))],
        [t("الفرق", "difference"), sgn(share(am, a.length) - share(tm, tx.length), 1), t("نقطة مئوية", "points"), ""]
      ]),
      f: "audio MSA = " + am + "/" + a.length + " = " + pct(share(am, a.length), 1) + "\ntext MSA = " + tm + "/" + tx.length + " = " + pct(share(tm, tx.length), 1),
      as: t("المقارنة على حقل اللهجة الرئيسي فقط، والسجلات المختلطة مش محسوبة فصحى ولا لهجة.",
            "The comparison uses the main dialect field only; mixed records count as neither."),
      cn: t("الفصحى " + pct(share(am, a.length), 1) + " في الصوت مقابل " + pct(share(tm, tx.length), 1) + " في النص. الصوت العربي في الكتالوج أقل فصحى، فمشروع ASR لازم يخطط للهجات من الأول.",
            "Standard Arabic is " + pct(share(am, a.length), 1) + " of audio against " + pct(share(tm, tx.length), 1) + " of text. Arabic audio here is less standard, so an ASR project must plan for dialects from the start.")
    };
  });

/* 74 */
an2("lang", "اللغات المتعددة × الشكل", "Multilingual by form",
  "أي شكل بيبقى متعدد اللغات أكتر؟", "Which form is most multilingual?",
  "نصيب متعدد اللغات داخل كل شكل.", "The multilingual share inside each form.",
  "زي ما تلاقي القواميس أكتر الكتب اللي فيها لغتين.", "Like dictionaries being the books most likely to carry two languages.",
  "لأن الشكل المختلط لغوياً محتاج فلترة قبل التدريب.",
  "Because a linguistically mixed form needs filtering before training.",
  function () {
    var forms = ["text", "audio", "images", "videos"];
    var rows = forms.map(function (f) {
      var rs = RECS.filter(function (r) { return r.f === f; });
      var ml = rs.filter(function (r) { return r.l === 1; }).length;
      return [esc(formName(f)), { html: fmt(rs.length, 0), cls: "num" }, { html: pct(share(ml, rs.length), 1), cls: "num" }];
    });
    return {
      html: tbl([t("الشكل", "Form"), t("سجلات", "Records"), t("متعدد اللغات", "multilingual")], rows),
      f: "share(Language = multilingual | Form = f)",
      as: t("الحقل بولياني: عربي أو متعدد؛ مفيش نسبة لكل لغة.",
            "The field is binary: Arabic or multilingual, with no per-language share."),
      cn: t("النص هو أعلى شكل في تعدد اللغات، والصوت أقل. يعني فلترة اللغة أهم في مشاريع النصوص، والهوية اللغوية في الصوت أوضح.",
            "Text carries the highest multilingual share and audio the lowest. Language filtering matters most in text projects, while audio's language identity is clearer.")
    };
  });

/* 75 */
an2("lang", "التقطيع × الشكل", "Tokenization by form",
  "أي شكل بييجي مقطّع جاهز؟", "Which form arrives pre-segmented?",
  "نصيب السجلات المقطّعة داخل كل شكل.", "The tokenized share inside each form.",
  "زي ما تلاقي الملفات الجاهزة للطباعة أكتر في قسم معين.", "Like print-ready files clustering in one section.",
  "لأن التقطيع الجاهز بيوفر أسبوع شغل في مشروع كامل.",
  "Because pre-segmentation saves a week of work on a whole project.",
  function () {
    var forms = ["text", "audio", "images", "videos"];
    var rows = forms.map(function (f) {
      var rs = RECS.filter(function (r) { return r.f === f; });
      var tk = rs.filter(function (r) { return r.tz; }).length;
      return [esc(formName(f)), { html: fmt(rs.length, 0), cls: "num" }, { html: pct(share(tk, rs.length), 1), cls: "num" }];
    });
    return {
      html: tbl([t("الشكل", "Form"), t("سجلات", "Records"), t("مقطّع", "tokenized")], rows),
      f: "share(Tokenized | Form = f)",
      as: t("الحقل بيسأل عن التقطيع الصرفي تحديداً.", "The field asks about morphological segmentation specifically."),
      cn: t("التقطيع نادر في كل الأشكال (أقل من 10% في النص). أي مشروع عربي لازم يخطط لخطوة تقطيع صرفي خاصة بيه.",
            "Tokenization is rare in every form (under 10% in text). Any Arabic project must plan its own morphological segmentation step.")
    };
  });

/* 76 */
an2("lang", "عربي فقط: مصر مقابل الكتالوج", "Arabic only: Egypt against the catalogue",
  "هل بيانات مصر أنقى لغوياً؟", "Is Egypt's data linguistically purer?",
  "نصيب «عربي فقط» في سجلات مصر مقابل الكتالوج.", "The Arabic-only share in Egyptian records against the catalogue.",
  "زي ما تقارن نسبة الكلام العربي الخالص في تسجيل محلي مقابل تسجيل دولي.", "Like comparing pure Arabic speech in a local recording against an international one.",
  "لأن النقاء اللغوي بيقلل تكلفة المعالجة.", "Because linguistic purity lowers processing cost.",
  function () {
    var eg = filter(function (r) { return r.d === "Egypt"; });
    var a = eg.filter(function (r) { return r.l === 0; }).length;
    var b = filter(function (r) { return r.l === 0; }).length;
    return {
      html: figs([
        [t("مصر: عربي فقط", "Egypt: Arabic only"), pct(share(a, eg.length), 1), "", nd(String(a)) + " / " + nd(String(eg.length)), "F63"],
        [t("الكتالوج: عربي فقط", "catalogue: Arabic only"), pct(share(b, N), 1), "", nd(String(b)) + " / " + nd(String(N))],
        [t("الفرق", "difference"), sgn(share(a, eg.length) - share(b, N), 1), t("نقطة", "points"), ""]
      ]),
      f: "EG arabic-only = " + a + "/" + eg.length + " = " + pct(share(a, eg.length), 1) + "\ncatalogue = " + b + "/" + N + " = " + pct(share(b, N), 1),
      as: t("الحقل بولياني، فمش بيقول نسبة العربية داخل السجل المختلط.",
            "The field is binary, so it does not say Arabic's share inside a mixed record."),
      cn: t("بيانات مصر " + pct(share(a, eg.length), 1) + " عربي فقط مقابل " + pct(share(b, N), 1) + " للكتالوج. مصر أنقى لغوياً، وده بيخليها أسهل في التدريب وأضيق في التغطية.",
            "Egypt's records are " + pct(share(a, eg.length), 1) + " Arabic-only against " + pct(share(b, N), 1) + " for the catalogue. Egypt is linguistically purer, which makes it easier to train on and narrower in coverage.")
    };
  });

/* 77 */
an2("lang", "الدول والدفع", "Countries and payment",
  "أي دولة عربية بياناتها مدفوعة أكتر؟", "Which Arabic country's data is most paid?",
  "نصيب «بمقابل مالي» لكل دولة عربية لها سجلات.",
  "The paid share for each Arabic country with records.",
  "زي ما تقارن رسوم دخول متاحف: نفس الشيء، وتذكرة مختلفة.",
  "Like comparing museum entry fees: the same thing at a different ticket.",
  "لأن ترتيب الدول بيتغير تماماً لما تحسب الوصول مش العدد.",
  "Because the ranking of countries changes entirely when you count access instead of volume.",
  function () {
    var rows = [];
    COUNTRIES.forEach(function (c) {
      var rs = filter(function (r) { return r.d === c; });
      if (!rs.length) return;
      var paid = rs.filter(function (r) { return r.ac === "With-Fee"; }).length;
      rows.push({ c: c, n: rs.length, paid: paid, p: share(paid, rs.length) });
    });
    rows.sort(function (a, b) { return b.p - a.p; });
    return {
      html: tbl([t("الدولة", "Country"), t("سجلات", "Records"), t("بمقابل مالي", "paid"), t("النسبة", "Share")],
        rows.slice(0, 8).map(function (x) {
          return [esc(dialectName(x.c)), { html: fmt(x.n, 0), cls: "num" }, { html: fmt(x.paid, 0), cls: "num" }, { html: pct(x.p, 1), cls: "num" }];
        })),
      f: "paid_share(c) = count(Access = With-Fee | Dialect = c) / count(Dialect = c)",
      as: t("الدول اللي لها سجل أو سجلين نسبتها غير مستقرة إحصائياً، والنسب معروضة للمقارنة مش للحكم.",
            "Countries with one or two records have unstable shares; the ratios are for comparison, not judgement."),
      cn: t("مصر والمغرب والسعودية أعلى نصيب دفع لأن أرشيفهم الأساسي على LDC. لو المشروع تجاري، أرخص طريق هو البيانات الحديثة المجانية مش الأرشيف.",
            "Egypt, Morocco and Saudi Arabia show the highest paid shares because their core archive sits on the LDC. For a commercial project, the cheaper route is recent free data, not the archive.")
    };
  });

/* 78 */
an2("lang", "التوسيم: بشري ولا آلي؟", "Labelling: human or machine?",
  "توزيع أسلوب التوسيم في الكتالوج.", "The split of annotation styles in the catalogue.",
  "عدد السجلات لكل أسلوب توسيم.", "The number of records per annotation style.",
  "زي ما تسأل مين صحّح الورقة: مدرس ولا برنامج.", "Like asking who marked the paper: a teacher or a program.",
  "لأن وسوم النموذج بتحمل أخطاء النموذج، ووسوم البشر بتحمل اختلاف البشر.",
  "Because model labels carry the model's errors and human labels carry human disagreement.",
  function () {
    var c = countBy(RECS, function (r) { return r.ann; });
    var human = pick(c, "human annotation"), llm = pick(c, "LLM annotation"), none = pick(c, "none");
    return {
      html: svgBars(c.map(function (x) { return { label: annName(x.k), v: x.n }; }), { ml: 220, aria: t("أسلوب التوسيم", "annotation style") }),
      f: "human = " + human + " (" + pct(share(human, N), 1) + "), LLM = " + llm + " (" + pct(share(llm, N), 1) + "), none = " + none,
      as: t("السجل ممكن يعلن أكثر من أسلوب، فالمجموع أكبر من عدد السجلات.",
            "A record may declare several styles, so the total exceeds the record count."),
      cn: t("التوسيم البشري " + pct(share(human, N), 1) + "، وتوسيم النموذج اللغوي " + pct(share(llm, N), 1) + ". الكتالوج لسه بشري الأساس، وده بيدي ثقة أعلى وسعر إنتاج أعلى.",
            "Human labelling is " + pct(share(human, N), 1) + " and language-model labelling " + pct(share(llm, N), 1) + ". The catalogue is still human-based, which buys higher trust at a higher production cost.")
    };
  });

/* 79 */
an2("form", "الوسيط الحجمي لكل شكل", "Median volume by form",
  "حجم السجل النموذجي في كل شكل (داخل الوحدة الغالبة).",
  "The typical record size per form, inside its dominant unit.",
  "وسيط الحجم داخل الوحدة الأكثر شيوعاً في كل شكل.",
  "The median volume inside each form's most common unit.",
  "زي ما تقيس حجم كتاب بالصفحات ومقطع فيديو بالدقائق.",
  "Like measuring a book in pages and a video in minutes.",
  "لأن «الحجم» بلا وحدة ملهوش معنى، والوسيط بيقول الحجم العادي مش الشاذ.",
  "Because size without a unit means nothing, and the median gives the ordinary size, not the outlier.",
  function () {
    var rows = ["text", "audio", "images", "videos"].map(function (f) {
      var rs = RECS.filter(function (r) { return r.f === f; });
      var uc = unitCounts(rs)[0];
      var vs = rs.filter(function (r) { return r.u === uc.k; }).map(vol).filter(function (v) { return v !== null; });
      return [esc(formName(f)), esc(unitName(uc.k)), { html: fmt(median(vs), 1), cls: "num" }, { html: fmt(Math.max.apply(null, vs), 0), cls: "num" }];
    });
    return {
      html: tbl([t("الشكل", "Form"), t("الوحدة الغالبة", "dominant unit"), t("وسيط الحجم", "median size"), t("أكبر حجم", "largest")], rows),
      f: "median(Volume) inside each form's most frequent unit; zeros excluded",
      as: t("الوحدات مختلفة بين الصفوف، فالأرقام مش مقارنة بينها — كل صف مستقل.",
            "The units differ between rows, so the numbers are not comparable across rows; each row stands alone."),
      cn: t("السجل النصي النموذجي بآلاف الجمل، والصوتي بعشرات الساعات. الفرق بين الوسيط وأكبر سجل بيقول إن الكتالوج منحرف بشدة، والحساب لازم يبقى بالوسيط.",
            "The typical text record runs to thousands of sentences and the typical audio record to tens of hours. The gap between median and largest shows heavy skew, so the median is the honest summary.")
    };
  });

/* 80 */
an2("form", "أكبر عشرة سجلات بالحجم", "The ten largest records",
  "أكبر السجلات داخل كل وحدة، بلا جمع بين وحدات.", "The largest records inside each unit, with no cross-unit summing.",
  "أكبر السجلات مرتبة داخل وحدتها.", "The largest records ranked inside their own unit.",
  "زي ما ترتب أكبر المباني في مدينة حسب الأدوار، ومتخلطهمش مع أكبر المصانع بالمتر.",
  "Like ranking a city's tallest buildings by floors, not mixing them with factories by area.",
  "لأن أكبر سجل بيحدد أي رقم إجمالي أكتر من ألف سجل صغير.",
  "Because the largest records set any total more than a thousand small ones do.",
  function () {
    var tk = RECS.filter(function (r) { return r.u === "tokens" && vol(r); }).sort(function (a, b) { return vol(b) - vol(a); }).slice(0, 5);
    var hrs = RECS.filter(function (r) { return r.u === "hours" && vol(r); }).sort(function (a, b) { return vol(b) - vol(a); }).slice(0, 5);
    function rowsOf(list, unit) {
      return list.map(function (r) { return [esc(r.n), { html: nd(String(r.y)), cls: "num" }, { html: fmt(vol(r), 0) + " " + esc(unitName(unit)), cls: "num" }, esc(dialectName(r.d))]; });
    }
    return {
      html: tbl([t("السجل", "Record"), t("السنة", "Year"), t("الحجم", "Volume"), t("اللهجة", "Dialect")], rowsOf(tk, "tokens").concat(rowsOf(hrs, "hours"))) +
        cap(t("الخمسة الأولى بالتوكن، والخمسة التالية بالساعات. مفيش ترتيب واحد بين الوحدتين.",
              "The first five are in tokens and the next five in hours. There is no single ranking across the two units.")),
      f: "top5 where Unit = tokens; top5 where Unit = hours; no sum across units",
      as: t("السجلات دي هي اللي بتحدد إجمالي التوكنات والساعات، ولو اتشالت الأرقام هتتغير بنسبة كبيرة.",
            "These records set the token and hour totals; removing them would move the figures a long way."),
      cn: t("الرقم الضخم للتوكنات مصدره سجلات زحف ويب قليلة، والساعات مصدرها عدد قليل من التسجيلات الطويلة. الكتالوج في العمق أرشيف صغير جداً مع طبقة ضخمة من الويب.",
            "The huge token figure comes from a few web-crawl records and the hours from a few long recordings. Underneath, the catalogue is a very small archive with an enormous web layer.")
    };
  });

/* 81 */
an2("form", "الصور والفيديو: أين اختفوا؟", "Images and video: where did they go?",
  "توزيع الصور والفيديو على السنوات.", "The year split of image and video records.",
  "عدد سجلات الصور والفيديو في كل فترة.", "The number of image and video records in each period.",
  "زي ما تلاقي قسم الصور في مكتبة اتفتح متأخر.", "Like a library's image section opening late.",
  "لأن النمو في الأشكال غير النصية بيقول إن البنية التحتية بتتوسع ولا لأ.",
  "Because growth in non-text forms says whether the infrastructure is widening.",
  function () {
    var p1 = filter(function (r) { return r.y <= 2015 && (r.f === "images" || r.f === "videos"); });
    var p2 = filter(function (r) { return r.y >= 2016 && r.y <= 2025 && (r.f === "images" || r.f === "videos"); });
    return {
      html: figs([
        [t("حتى 2015", "to 2015"), fmt(p1.length, 0), t("سجل", "records"), "", "F64"],
        [t("2016–2025", "2016–2025"), fmt(p2.length, 0), t("سجل", "records")],
        [t("المضاعف", "multiple"), fmt(p2.length / Math.max(1, p1.length), 1) + "×", "", ""]
      ]),
      f: "images+videos to 2015 = " + p1.length + "; 2016–2025 = " + p2.length,
      as: t("الفترتين غير متساويتين في الطول (15 سنة مقابل 10)، والمضاعف بيقارن الأعداد مش المعدلات.",
            "The periods differ in length (15 years against 10), and the multiple compares counts, not rates."),
      cn: t("الصور والفيديو اتضاعفوا " + fmt(p2.length / Math.max(1, p1.length), 1) + " مرة في عشر سنوات، وده نمو أسرع من الكتالوج نفسه. الأشكال غير النصية بقت بتدخل الكتالوج بمعدل أعلى.",
            "Images and video multiplied " + fmt(p2.length / Math.max(1, p1.length), 1) + " times in ten years, faster than the catalogue itself. Non-text forms now enter at a higher rate.")
    };
  });

/* 82 */
an2("form", "توزيع مدة التسجيلات", "The spread of recording durations",
  "ربيعات ساعات الصوت: كم سجل بيغطي كم ساعة؟", "Quartiles of audio hours: how many records carry how many hours?",
  "الربيعات (25%، الوسيط، 75%) لساعات السجلات الصوتية.",
  "The quartiles (25%, median, 75%) of audio-hour records.",
  "زي ما تلاقي معظم التسجيلات دقايق وقليل منها ساعات طويلة.",
  "Like most recordings lasting minutes and a few lasting hours.",
  "لأن توزيع المدة بيقول إذا كان المشروع محتاج تجميع تسجيلات صغيرة ولا شراء سجل ضخم.",
  "Because the spread says whether a project must pool small recordings or buy one large one.",
  function () {
    var vs = RECS.filter(function (r) { return r.u === "hours"; }).map(vol).filter(function (v) { return v !== null; }).sort(function (a, b) { return a - b; });
    function q(p) { return vs[Math.floor((vs.length - 1) * p)]; }
    var big = vs.filter(function (v) { return v >= 100; });
    return {
      html: figs([
        [t("الربيع الأول", "25th percentile"), fmt(q(0.25), 1), t("ساعة", "hours"), "", "F65"],
        [t("الوسيط", "median"), fmt(q(0.5), 1), t("ساعة", "hours")],
        [t("الربيع الثالث", "75th percentile"), fmt(q(0.75), 1), t("ساعة", "hours")],
        [t("سجلات ≥ 100 ساعة", "records ≥ 100 hours"), fmt(big.length, 0), t("سجل", "records"), pct(share(big.reduce(function (s, v) { return s + v; }, 0), vs.reduce(function (s, v) { return s + v; }, 0)), 1) + " " + t("من الساعات", "of the hours")]
      ]),
      f: "quartiles over " + vs.length + " hour records\nrecords ≥ 100 h = " + big.length + " holding " + fmt(big.reduce(function (s, v) { return s + v; }, 0), 0) + " h",
      as: t("الربيعات محسوبة على السجلات مش على الساعات، فسجل واحد ضخم بياخد ربع واحد بس.",
            "Quartiles are over records, not hours, so one huge record occupies only one slot."),
      cn: t("نصف السجلات الصوتية أقل من " + fmt(q(0.5), 1) + " ساعة، و" + nd(String(big.length)) + " سجلاً فقط بتحمل " + pct(share(big.reduce(function (s, v) { return s + v; }, 0), vs.reduce(function (s, v) { return s + v; }, 0)), 1) + " من الساعات. المشروع محتاج عدد صغير من السجلات الكبيرة مش تجميع آلاف الصغيرة.",
            "Half of the audio records are under " + fmt(q(0.5), 1) + " hours, and only " + nd(String(big.length)) + " records hold " + pct(share(big.reduce(function (s, v) { return s + v; }, 0), vs.reduce(function (s, v) { return s + v; }, 0)), 1) + " of the hours. A project needs a few large records, not thousands of small ones.")
    };
  });

/* 83 */
an2("form", "الوثائق: وحدة النص الطويل", "Documents: the long-text unit",
  "سجلات وحدة «وثائق» وحجمها.", "Records in the documents unit and their size.",
  "عدد سجلات وحدة الوثائق ووسيطها وأكبر سجل.", "The count of document-unit records, their median and largest.",
  "زي ما تعدّ ملفات أرشيف: العدد قليل والحجم كبير.", "Like counting archive files: few items, large size.",
  "لأن الوثائق هي وحدة النص الطويل، ومشاريع الاسترجاع بتعتمد عليها.",
  "Because documents are the long-text unit, and retrieval projects lean on them.",
  function () {
    var d = RECS.filter(function (r) { return r.u === "documents"; });
    var vs = d.map(vol).filter(function (v) { return v !== null; });
    var top = d.slice().sort(function (a, b) { return (vol(b) || 0) - (vol(a) || 0); })[0];
    return {
      html: figs([
        [t("سجلات الوثائق", "document records"), fmt(d.length, 0), t("سجل", "records"), "", "F66"],
        [t("وسيط الحجم", "median size"), fmt(median(vs), 0), t("وثيقة", "documents")],
        [t("أكبر سجل", "largest record"), fmt(vol(top), 0), t("وثيقة", "documents"), esc(top.n)]
      ]),
      f: "documents = " + d.length + ", median = " + fmt(median(vs), 0) + ", max = " + fmt(vol(top), 0),
      as: t("الوسيط بعد استبعاد الأصفار المنشورة.", "The median excludes the published zeros."),
      cn: t("الوثائق " + nd(String(d.length)) + " سجلاً بوسيط " + fmt(median(vs), 0) + " وثيقة، وأكبر سجل " + fmt(vol(top), 0) + ". الفجوة الكبيرة بين الوسيط والأكبر معناها أن مشروع الاسترجاع لازم يتعامل مع سجلات بأحجام متباعدة جداً.",
            "Documents make " + nd(String(d.length)) + " records with a median of " + fmt(median(vs), 0) + " and a largest of " + fmt(vol(top), 0) + ". That wide gap means a retrieval project must handle record sizes of very different scale.")
    };
  });

/* 84 */
an2("form", "الجمل مقابل التوكنات: توزيع السجلات", "Sentences against tokens: how records split",
  "أي وحدة بتحكم الكتالوج؟", "Which unit dominates the catalogue?",
  "نصيب الجمل والتوكنات والوثائق من السجلات.", "The share of sentences, tokens and documents among records.",
  "زي ما تلاقي أكتر الملفات في أرشيف مكتوبة بصفحات مش بكلمات.", "Like most archive files being counted in pages, not words.",
  "لأن أي مقارنة بين سجلات بوحدتين مختلفتين مش ممكنة بلا تحويل، والكتالوج مش بيقول معامل التحويل.",
  "Because comparing records in two units needs a conversion factor the catalogue does not give.",
  function () {
    var c = unitCounts(RECS);
    var three = ["sentences", "tokens", "documents"].map(function (u) { return { k: u, n: pick(c, u) }; });
    var tot = three.reduce(function (s, x) { return s + x.n; }, 0);
    return {
      html: splitBar(three.map(function (x, i) { return { label: unitName(x.k), v: x.n, color: COLORS[i] }; })) +
        figs([[t("الوحدات الثلاث", "the three units"), fmt(tot, 0), t("سجل", "records"), pct(share(tot, N), 1) + " " + t("من الكتالوج", "of the catalogue"), "F67"]]),
      f: "sentences + tokens + documents = " + tot + " (" + pct(share(tot, N), 1) + " of " + N + ")",
      as: t("الحساب على عدد السجلات فقط، ومش بيجمع أي حجم.",
            "The count is of records only and sums no volume."),
      cn: t("" + pct(share(tot, N), 1) + " من السجلات بوحدات نصية ثلاث، وأغلبها جمل. الوحدات النصية متقسمة كده يعني أي «إجمالي حجم» واحد مستحيل بلا معامل تحويل صريح.",
            pct(share(tot, N), 1) + " of records use three text units, mostly sentences. That split means any single “total volume” is impossible without an explicit conversion factor.")
    };
  });
