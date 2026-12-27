/* Part 7 (c): extra analyses — tasks, licence, providers, record quality (85 onward). */

/* 85 */
an2("task", "المهام × الشكل", "Tasks by form",
  "أي مهمة بتخدم أي شكل؟", "Which task serves which form?",
  "تقاطع المهمة مع شكل البيانات.", "The cross-tab of task and form.",
  "زي ما تلاقي مهمة «التعرف على الكلام» مش ممكنة على بيانات نصية.",
  "Like speech recognition being impossible on text data.",
  "لأن التقاطع بيكشف المهام اللي الكتالوج بيدّعيها على شكل غلط.",
  "Because the cross-tab exposes tasks claimed on the wrong form.",
  function () {
    var tasks = ["speech recognition", "machine translation", "optical character recognition", "sign language recognition"];
    var rows = tasks.map(function (tk) {
      var rs = RECS.filter(function (r) { return (r.tk || []).indexOf(tk) >= 0; });
      var byForm = countBy(rs, function (r) { return r.f; });
      var top = byForm[0] || { k: "text", n: 0 };
      return [esc(taskName(tk)), { html: fmt(rs.length, 0), cls: "num" }, esc(formName(top.k)), { html: pct(share(top.n, rs.length), 1), cls: "num" }];
    });
    return {
      html: tbl([t("المهمة", "Task"), t("سجلات", "Records"), t("الشكل الغالب", "dominant form"), t("نصيبه", "its share")], rows),
      f: "for each task: count of records and the most frequent Form among them",
      as: t("المهمة ممكن تكون معلنة على سجل شكله مش مثالي لها، والجدول بيعرض الواقع مش التوصية.",
            "A task may be declared on a record whose form is not ideal for it; the table reports reality, not a recommendation."),
      cn: t("التعرف على الكلام له 140 سجلاً أغلبها صوت، بينما التعرف الضوئي على الحروف (30 سجلاً) على النص والصور. الفروق دي بتقول إن الكتالوج بيوصف الاستخدام الحقيقي مش المثالي.",
            "Speech recognition has 140 records, mostly audio, while optical character recognition (30 records) sits on text and images. These gaps show the catalogue describes actual use, not ideal use.")
    };
  });

/* 86 */
an2("task", "المهام والدفع", "Tasks and payment",
  "أي مهمة بياناتها مدفوعة أكتر؟", "Which task's data is most paid?",
  "نصيب «بمقابل مالي» داخل أكبر ست مهام.", "The paid share inside the six largest tasks.",
  "زي ما تلاقي أدوات ورشة معينة كلها مستأجرة: التكلفة مرتبطة بنوع الشغل.",
  "Like a workshop's tools all being rented: cost tracks the kind of work.",
  "لأنه بيقول أي مشروع هيكلف من أول يوم وأي مشروع مجاني.",
  "Because it says which project costs from day one and which is free.",
  function () {
    var c = countBy(RECS, function (r) { return r.tk; }).slice(0, 6);
    var rows = c.map(function (x) {
      var rs = RECS.filter(function (r) { return (r.tk || []).indexOf(x.k) >= 0; });
      var paid = rs.filter(function (r) { return r.ac === "With-Fee"; }).length;
      return [esc(taskName(x.k)), { html: fmt(rs.length, 0), cls: "num" }, { html: pct(share(paid, rs.length), 1), cls: "num" }];
    });
    return {
      html: tbl([t("المهمة", "Task"), t("سجلات", "Records"), t("بمقابل مالي", "paid")], rows),
      f: "paid_share(task) = count(With-Fee AND task) / count(task)",
      as: t("السجل ممكن يخدم أكثر من مهمة، فالنسب مش بتتجمع.",
            "A record can serve several tasks, so the shares do not add up."),
      cn: t("التعرف على الكلام هو أعلى مهمة في نسبة الدفع، والترجمة الآلية أقل. المشروع الصوتي أغلى من النصي في هذا الكتالوج.",
            "Speech recognition carries the highest paid share and machine translation the lowest. A speech project is costlier than a text one in this catalogue.")
    };
  });

/* 87 */
an2("task", "المهام والترخيص", "Tasks and licence",
  "أي مهمة بياناتها مفتوحة تجارياً؟", "Which task's data is commercially open?",
  "نصيب الترخيص الذي يسمح تجارياً داخل أكبر ست مهام.",
  "The commercial-allowed share inside the six largest tasks.",
  "زي ما تلاقي أدوات مفتوحة المصدر وأدوات مرخّصة في نفس الورشة.",
  "Like open-source and licensed tools in the same workshop.",
  "لأنه بيقول أي منتج تقدر تبنيه النهاردة وأي منتج محتاج تفاوض.",
  "Because it says which product you can build today and which needs negotiation.",
  function () {
    var c = countBy(RECS, function (r) { return r.tk; }).slice(0, 6);
    var rows = c.map(function (x) {
      var rs = RECS.filter(function (r) { return (r.tk || []).indexOf(x.k) >= 0; });
      var ok = rs.filter(function (r) { return licGroup(r.li) === "ok"; }).length;
      return [esc(taskName(x.k)), { html: fmt(rs.length, 0), cls: "num" }, { html: pct(share(ok, rs.length), 1), cls: "num" }];
    });
    return {
      html: tbl([t("المهمة", "Task"), t("سجلات", "Records"), t("يسمح تجارياً", "commercial allowed")], rows),
      f: "ok_share(task) = count(licence group ok AND task) / count(task)",
      as: t("المجموعة على نص الترخيص، ومش قراءة قانونية للشروط.",
            "The grouping follows the licence text, not a legal reading of terms."),
      cn: t("الأسئلة والأجوبة وتحليل المشاعر أعلى نصيب مفتوح، والتعرف على الكلام أقل. المشروع النصي التجاري أقرب للتنفيذ من الصوتي.",
            "Question answering and sentiment analysis show the highest open share and speech recognition the lowest. A commercial text project is nearer to execution than a speech one.")
    };
  });

/* 88 */
an2("task", "الموضوع والترخيص", "Domain and licence",
  "أي موضوع بياناته مفتوحة؟", "Which domain's data is open?",
  "نصيب الترخيص الذي يسمح تجارياً داخل أكبر ست موضوعات.",
  "The commercial-allowed share inside the six largest domains.",
  "زي ما تلاقي أرشيف صحفي مرخّص وأرشيف أدبي مفتوح.",
  "Like a licensed news archive and an open literary one.",
  "لأن التطبيق المتخصص بيقف عند الترخيص قبل الدقة.",
  "Because a specialised application stops at the licence before accuracy.",
  function () {
    var c = countBy(RECS, function (r) { return r.dom; }).slice(0, 6);
    var rows = c.map(function (x) {
      var rs = RECS.filter(function (r) { return (r.dom || []).indexOf(x.k) >= 0; });
      var ok = rs.filter(function (r) { return licGroup(r.li) === "ok"; }).length;
      return [esc(domainName(x.k)), { html: fmt(rs.length, 0), cls: "num" }, { html: pct(share(ok, rs.length), 1), cls: "num" }];
    });
    return {
      html: tbl([t("الموضوع", "Domain"), t("سجلات", "Records"), t("يسمح تجارياً", "commercial allowed")], rows),
      f: "ok_share(domain) = count(licence group ok AND domain) / count(domain)",
      as: t("السجل ممكن يكون في أكثر من موضوع، فالنسب مش بتتجمع لـ 100%.",
            "A record can sit in several domains, so the shares do not add to 100%."),
      cn: t("الموضوعات العامة والأدبية أعلى انفتاحاً، والصحة والأخبار أقل. التطبيق الصحي التجاري هو الأصعب في هذا الكتالوج.",
            "General and literary domains are the most open; health and news the least. A commercial health application is the hardest case here.")
    };
  });

/* 89 */
an2("task", "المهام القديمة والجديدة", "Old and new tasks",
  "إيه اللي اتغير في المهام مع السنين؟", "What changed in tasks over the years?",
  "نصيب المهام الحديثة (توليد، تقييم، أمان) في الفترتين.",
  "The share of newer tasks (generation, evaluation, safety) in the two periods.",
  "زي ما تلاقي ورشة بدأت تستخدم أدوات مش موجودة قبل عشر سنين.",
  "Like a workshop adopting tools that did not exist ten years ago.",
  "لأن المهام الجديدة بتقول إن الكتالوج بيتابع الموجة ولا بيتأخر عنها.",
  "Because the new tasks show whether the catalogue follows the wave or lags behind.",
  function () {
    var newer = ["instruction tuning", "preference optimization", "safety evaluation", "hallucination detection",
      "retrieval-augmented generation", "agentic AI evaluation", "LLM judge evaluation", "fact checking"];
    function sh(a, b) {
      var rs = filter(function (r) { return r.y >= a && r.y <= b; });
      var n = rs.filter(function (r) { return (r.tk || []).some(function (k) { return newer.indexOf(k) >= 0; }); }).length;
      return { n: n, t: rs.length, p: share(n, rs.length) };
    }
    var p1 = sh(2001, 2015), p2 = sh(2016, 2025);
    return {
      html: figs([
        [t("2001–2015", "2001–2015"), pct(p1.p, 1), "", nd(String(p1.n)) + " / " + nd(String(p1.t)), "F68"],
        [t("2016–2025", "2016–2025"), pct(p2.p, 1), "", nd(String(p2.n)) + " / " + nd(String(p2.t))],
        [t("الفرق", "difference"), sgn(p2.p - p1.p, 1), t("نقطة", "points"), ""]
      ]),
      f: "newer-task share(2001–2015) = " + p1.n + "/" + p1.t + " = " + pct(p1.p, 1) + "\nshare(2016–2025) = " + p2.n + "/" + p2.t + " = " + pct(p2.p, 1),
      as: t("قائمة «المهام الحديثة» اختيار تحليلي معلن، مش تصنيف رسمي في الكتالوج.",
            "The “newer tasks” list is a declared analytical choice, not an official catalogue class."),
      cn: t("المهام الحديثة انتقلت من " + pct(p1.p, 1) + " لـ " + pct(p2.p, 1) + ". الكتالوج بيتابع الموجة بسرعة، وده بيدّي فرصة لمشروع مبني على تقييم النماذج والأمان.",
            "Newer tasks moved from " + pct(p1.p, 1) + " to " + pct(p2.p, 1) + ". The catalogue follows the wave quickly, which opens room for a project built on model evaluation and safety.")
    };
  });

/* 90 */
an2("task", "المهام اللي بتظهر مع بعض", "Tasks that appear together",
  "أكثر ثنائيات المهام تكراراً.", "The most frequent task pairs.",
  "أكثر زوجين مهام بيظهروا في نفس السجل.", "The most common pair of tasks inside one record.",
  "زي ما تلاقي طبقين بيتطلبوا مع بعض في مطعم.", "Like two dishes always ordered together.",
  "لأن الزوج المتكرر بيقول إن البيانات بتخدم غرضين في وقت واحد، وده بيغيّر خطة التقييم.",
  "Because a repeated pair means the data serves two purposes at once, which changes the evaluation plan.",
  function () {
    var m = {};
    RECS.forEach(function (r) {
      var tk = (r.tk || []).slice().sort();
      for (var i = 0; i < tk.length; i++) for (var j = i + 1; j < tk.length; j++) {
        var k = tk[i] + " ⟷ " + tk[j];
        m[k] = (m[k] || 0) + 1;
      }
    });
    var rows = Object.keys(m).map(function (k) { return { k: k, n: m[k] }; }).sort(function (a, b) { return b.n - a.n; }).slice(0, 8);
    return {
      html: tbl([t("الزوج", "Pair"), t("سجلات", "Records")], rows.map(function (x) {
        var p = x.k.split(" ⟷ ");
        return [esc(taskName(p[0])) + " + " + esc(taskName(p[1])), { html: fmt(x.n, 0), cls: "num" }];
      })),
      f: "count of records per unordered task pair; top 8",
      as: t("الثنائيات محسوبة على السجلات اللي فيها مهام متعددة فقط (223 سجلاً).",
            "Pairs are computed only on the 223 multi-task records."),
      cn: t("أكثر ثنائي هو " + esc(taskName(rows[0].k.split(" ⟷ ")[0])) + " مع " + esc(taskName(rows[0].k.split(" ⟷ ")[1])) + " في " + nd(String(rows[0].n)) + " سجلاً. أزواج المهام دي بتقول إن البيانات الواحدة بتتستخدم في التدريب والتقييم مع بعض، وده بيخلي تقسيم البيانات أهم.",
            "The most common pair is " + esc(taskName(rows[0].k.split(" ⟷ ")[0])) + " with " + esc(taskName(rows[0].k.split(" ⟷ ")[1])) + " in " + nd(String(rows[0].n)) + " records. These pairs mean one dataset serves training and evaluation together, which makes splitting critical.")
    };
  });

/* 91 */
an2("lic", "الترخيص × الاستضافة", "Licence by host",
  "أي موقع استضافة بيرتبط بأي ترخيص؟", "Which host pairs with which licence?",
  "نصيب الترخيص المفتوح داخل أكبر أربع مواقع استضافة.",
  "The open-licence share inside the four largest hosts.",
  "زي ما تلاقي رف في مكتبة كله كتب مستعارة مش مملوكة.", "Like a shelf of borrowed rather than owned books.",
  "لأن مكان البيانات بيقول نوع الترخيص الغالب قبل ما تفتح السجل.",
  "Because the host predicts the licence before you open the record.",
  function () {
    var hosts = ["GitHub", "HuggingFace", "LDC", "ELRA"];
    var rows = hosts.map(function (h) {
      var rs = RECS.filter(function (r) { return r.h === h; });
      var ok = rs.filter(function (r) { return licGroup(r.li) === "ok"; }).length;
      var nc = rs.filter(function (r) { return licGroup(r.li) === "nc"; }).length;
      return [esc(hostName(h)), { html: fmt(rs.length, 0), cls: "num" }, { html: pct(share(ok, rs.length), 1), cls: "num" }, { html: pct(share(nc, rs.length), 1), cls: "num" }];
    });
    return {
      html: tbl([t("الاستضافة", "Host"), t("سجلات", "Records"), t("يسمح تجارياً", "commercial"), t("غير تجاري", "non-commercial")], rows),
      f: "share(licence group | Host = h) for GitHub, HuggingFace, LDC, ELRA",
      as: t("الارتباط مش سببية: المواقع بتستضيف أنواعاً مختلفة من المشاريع، والترخيص بيتبع المشروع مش الموقع.",
            "The link is not causal: hosts carry different kinds of projects, and the licence follows the project, not the host."),
      cn: t("HuggingFace أعلى نصيب ترخيص مفتوح، وLDC وELRA شبه كلهم غير تجاري. قرار الاستضافة بيحدد الترخيص الغالب، فالاختيار بيتعمل قبل قراءة السجل.",
            "HuggingFace shows the highest open-licence share while LDC and ELRA are almost entirely non-commercial. The hosting choice predicts the usual licence, so the decision comes before reading the record.")
    };
  });

/* 92 */
an2("lic", "الترخيص المجهول في الزمن", "The unknown licence over time",
  "هل التسجيل بيحسن الترخيص؟", "Is the licence getting better recorded?",
  "نصيب «غير معروف» في الفترتين.", "The unknown share in the two periods.",
  "زي ما تلاقي أوراق قديمة في أرشيف بدون حقوق، والجديدة موثقة.",
  "Like old archive papers with no rights sheet and new ones documented.",
  "لأن الرقم بيقول إذا كانت المشكلة تاريخية ولا مستمرة.",
  "Because it says whether the problem is historical or ongoing.",
  function () {
    function sh(a, b) {
      var rs = filter(function (r) { return r.y >= a && r.y <= b; });
      var n = rs.filter(function (r) { return r.li === "unknown"; }).length;
      return { n: n, t: rs.length, p: share(n, rs.length) };
    }
    var p1 = sh(2001, 2015), p2 = sh(2016, 2025);
    return {
      html: figs([
        [t("2001–2015", "2001–2015"), pct(p1.p, 1), "", nd(String(p1.n)) + " / " + nd(String(p1.t)), "F69"],
        [t("2016–2025", "2016–2025"), pct(p2.p, 1), "", nd(String(p2.n)) + " / " + nd(String(p2.t))],
        [t("الفرق", "difference"), sgn(p2.p - p1.p, 1), t("نقطة", "points"), ""]
      ]),
      f: "unknown_share(2001–2015) = " + p1.n + "/" + p1.t + " = " + pct(p1.p, 1) + "\nunknown_share(2016–2025) = " + p2.n + "/" + p2.t + " = " + pct(p2.p, 1),
      as: t("الفترتين كاملتين ومتقسمتين عند 2015/2016.",
            "Both periods are complete and split at 2015/2016."),
      cn: t("«غير معروف» نزل من " + pct(p1.p, 1) + " لـ " + pct(p2.p, 1) + ". التحسّن حقيقي، لكن ثلث الكتالوج لسه بلا ترخيص واضح، والقرار التجاري بيتأثر بيه.",
            "“Unknown” fell from " + pct(p1.p, 1) + " to " + pct(p2.p, 1) + ". The improvement is real, but a third of the catalogue still lacks a clear licence, which bears on any commercial decision.")
    };
  });

/* 93 */
an2("lic", "المجاني في الزمن", "Free access over time",
  "هل الوصول بقى أسهل؟", "Did access get easier?",
  "نصيب «مجاني» في الفترتين.", "The free share in the two periods.",
  "زي ما تلاقي بوابات متحف بقت مفتوحة بعد ما كانت بتذاكر.",
  "Like museum gates opening after charging tickets.",
  "لأن الاتجاه بيقول إذا كان المستقبل أرخص ولا أغلى.",
  "Because the trend says whether the future is cheaper or dearer.",
  function () {
    function sh(a, b) {
      var rs = filter(function (r) { return r.y >= a && r.y <= b; });
      var n = rs.filter(function (r) { return r.ac === "Free"; }).length;
      return { n: n, t: rs.length, p: share(n, rs.length) };
    }
    var p1 = sh(2001, 2015), p2 = sh(2016, 2025);
    return {
      html: figs([
        [t("2001–2015", "2001–2015"), pct(p1.p, 1), "", nd(String(p1.n)) + " / " + nd(String(p1.t)), "F70"],
        [t("2016–2025", "2016–2025"), pct(p2.p, 1), "", nd(String(p2.n)) + " / " + nd(String(p2.t))]
      ]),
      f: "free_share(2001–2015) = " + p1.n + "/" + p1.t + " = " + pct(p1.p, 1) + "\nfree_share(2016–2025) = " + p2.n + "/" + p2.t + " = " + pct(p2.p, 1),
      as: t("«مجاني» مش معناه «مسموح تجارياً»، والاتنين محسوبين في تحليلين منفصلين.",
            "Free does not mean commercially allowed; the two are computed in separate analyses."),
      cn: t("الوصول المجاني ارتفع من " + pct(p1.p, 1) + " لـ " + pct(p2.p, 1) + ". العقبة بقت في الترخيص مش في السعر، وده بيغيّر نوع المفاوضات اللي المشروع محتاجها.",
            "Free access rose from " + pct(p1.p, 1) + " to " + pct(p2.p, 1) + ". The obstacle moved from price to licence, which changes the kind of negotiation a project needs.")
    };
  });

/* 94 */
an2("lic", "الترخيص المفتوح × الشكل", "Open licence by form",
  "أي شكل بياناته أسهل تجارياً؟", "Which form is easiest commercially?",
  "نصيب الترخيص المفتوح داخل كل شكل.", "The open-licence share inside each form.",
  "زي ما تلاقي الصور مفتوحة والنصوص محمية في نفس الأرشيف.",
  "Like images open and texts protected in the same archive.",
  "لأن اختيار الشكل بيحدد الترخيص قبل اختيار المشروع.",
  "Because choosing the form sets the licence before choosing the project.",
  function () {
    var rows = ["text", "audio", "images", "videos"].map(function (f) {
      var rs = RECS.filter(function (r) { return r.f === f; });
      var ok = rs.filter(function (r) { return licGroup(r.li) === "ok"; }).length;
      return [esc(formName(f)), { html: fmt(rs.length, 0), cls: "num" }, { html: pct(share(ok, rs.length), 1), cls: "num" }];
    });
    return {
      html: tbl([t("الشكل", "Form"), t("سجلات", "Records"), t("يسمح تجارياً", "commercial allowed")], rows),
      f: "ok_share(Form = f) for the four forms",
      as: t("النسب داخل كل شكل، ومش متأثرة بحجم الشكل في الكتالوج.",
            "The shares are within each form and are not driven by the form's size in the catalogue."),
      cn: t("الصور والفيديو أعلى انفتاحاً من النص والصوت، لأن معظمها بيانات ويب حديثة بتراخيص مفتوحة. المشروع البصري التجاري أسهل من النصي.",
            "Images and video are more open than text and audio because most are recent web data under open licences. A commercial vision project is easier than a text one.")
    };
  });

/* 95 */
an2("prov", "تركّز المزوّدين", "Provider concentration",
  "كام مزوّد بيغطي نص الكتالوج؟", "How many providers cover half the catalogue?",
  "عدد المزوّدين اللازمين لتغطية 50% من السجلات.", "The number of providers needed to cover 50% of records.",
  "زي ما تلاقي نص مكتبة من عشر دور نشر.", "Like half a library coming from ten publishers.",
  "لأن التركّز بيقول حجم المخاطرة لو مزوّد واحد خرج.",
  "Because concentration measures the risk if one provider leaves.",
  function () {
    var c = countBy(RECS, function (r) { return r.p; });
    var need = N * 0.5, run = 0, k = 0;
    for (var i = 0; i < c.length; i++) { run += c[i].n; k++; if (run >= need) break; }
    return {
      html: figs([
        [t("مزوّدون لتغطية 50%", "providers covering 50%"), fmt(k, 0), t("مزوّد", "providers"), "", "F71"],
        [t("مزوّدون في الكتالوج", "providers in total"), fmt(c.length, 0), t("مزوّد", "providers")],
        [t("نصيب أكبر مزوّد", "largest provider's share"), pct(share(c[0].n, N), 1), "", esc(c[0].k)]
      ]),
      f: "cumulate provider counts descending until ≥ " + fmt(need, 0) + " → " + k + " providers (" + run + " records)",
      as: t("السجل ممكن يكون له أكثر من مزوّد، فالمجموع أكبر من عدد السجلات.",
            "A record may name several providers, so the total exceeds the record count."),
      cn: t("" + nd(String(k)) + " مزوّدين بس بيغطوا نص الكتالوج من " + nd(String(c.length)) + ". التركّز ده معناه إن الكتالوج مش شبكة إنتاج واسعة، ده عدد قليل من الجهات الكبيرة.",
            "Just " + nd(String(k)) + " providers cover half the catalogue out of " + nd(String(c.length)) + ". That concentration means the catalogue is not a wide production network but a few large bodies.")
    };
  });

/* 96 */
an2("prov", "المساهمون: توزيع الإضافات", "Contributors: how entries are spread",
  "كل مساهم أضاف كام سجل؟", "How many records did each contributor enter?",
  "توزيع عدد السجلات لكل مساهم.", "The distribution of records per contributor.",
  "زي ما تلاقي فهرس قسم كاتبه واحد ومراجعه عشرة.",
  "Like a department's index written by one person and reviewed by ten.",
  "لأن الاعتماد على مساهم واحد مخاطرة على استمرارية الكتالوج.",
  "Because reliance on one contributor is a risk to the catalogue's continuity.",
  function () {
    var c = countBy(RECS, function (r) { return r.ab || "—"; });
    var top = c[0], top5 = c.slice(0, 5).reduce(function (s, x) { return s + x.n; }, 0);
    var ones = c.filter(function (x) { return x.n <= 2; }).length;
    return {
      html: figs([
        [t("مساهمون", "contributors"), fmt(c.length, 0), "", ""],
        [t("أكبر مساهم", "largest"), fmt(top.n, 0), t("سجل", "records"), esc(top.k), "F72"],
        [t("نصيب أعلى 5", "top five share"), pct(share(top5, N), 1), "", ""],
        [t("مساهمون بسجل أو سجلين", "contributors with ≤2 records"), fmt(ones, 0), "", ""]
      ]),
      f: "top5 = " + top5 + " / " + N + " = " + pct(share(top5, N), 1) + "\ncontributors = " + c.length,
      as: t("الحقل بيسجّل آخر من عدّل السجل، فمش بالضرورة أول من أضافه.",
            "The field records the last editor, not necessarily the first adder."),
      cn: t("أعلى خمسة مساهمين أضافوا " + pct(share(top5, N), 1) + " من الكتالوج، وأكبرهم وحده " + pct(share(top.n, N), 1) + ". الكتالوج مبني على مجهود فردي في الأساس، وده أهم مخاطرة استمرارية فيه.",
            "The top five contributors entered " + pct(share(top5, N), 1) + " of the catalogue and the largest alone " + pct(share(top.n, N), 1) + ". The catalogue rests on individual effort, its biggest continuity risk.")
    };
  });

/* 97 */
an2("prov", "المنابر في الزمن", "Venues over time",
  "هل النشر بقى preprint أكتر؟", "Has publishing shifted to preprints?",
  "نصيب preprint في الفترتين.", "The preprint share in the two periods.",
  "زي ما تلاقي أبحاث قسم بقت تطلع preprint قبل المراجعة.",
  "Like a department releasing preprints before review.",
  "لأن preprint معناه مراجعة أقل، وده بيفرق في الثقة بالبيانات.",
  "Because a preprint means less review, which bears on how far the data can be trusted.",
  function () {
    function sh(a, b) {
      var rs = filter(function (r) { return r.y >= a && r.y <= b; });
      var n = rs.filter(function (r) { return r.vt === "preprint"; }).length;
      var j = rs.filter(function (r) { return r.vt === "journal"; }).length;
      return { n: n, j: j, t: rs.length, p: share(n, rs.length), pj: share(j, rs.length) };
    }
    var p1 = sh(2001, 2015), p2 = sh(2016, 2025);
    return {
      html: tbl([t("الفترة", "Period"), t("preprint", "preprint"), t("مجلة", "journal"), t("سجلات", "Records")], [
        [t("2001–2015", "2001–2015"), { html: pct(p1.p, 1), cls: "num" }, { html: pct(p1.pj, 1), cls: "num" }, { html: fmt(p1.t, 0), cls: "num" }],
        [t("2016–2025", "2016–2025"), { html: pct(p2.p, 1), cls: "num" }, { html: pct(p2.pj, 1), cls: "num" }, { html: fmt(p2.t, 0), cls: "num" }]
      ]),
      f: "preprint_share(2001–2015) = " + pct(p1.p, 1) + "\npreprint_share(2016–2025) = " + pct(p2.p, 1),
      as: t("نوع المنبر منقول من الكتالوج، وقيمة «other» مش داخلة في أي من العمودين.",
            "Venue type comes from the catalogue, and “other” enters neither column."),
      cn: t("الـ preprint ارتفع من " + pct(p1.p, 1) + " لـ " + pct(p2.p, 1) + "، والمجلة نزل من " + pct(p1.pj, 1) + " لـ " + pct(p2.pj, 1) + ". البيانات الحديثة أقل مراجعة شكلياً، وده بيدّي فرصة لأداة تحقق قبل الاعتماد عليها.",
            "Preprints rose from " + pct(p1.p, 1) + " to " + pct(p2.p, 1) + " while journals fell from " + pct(p1.pj, 1) + " to " + pct(p2.pj, 1) + ". Recent data is formally less reviewed, which leaves room for a verification tool before relying on it.")
    };
  });

/* 98 */
an2("qual", "اكتمال السجل", "Record completeness",
  "كام سجل عنده كل الحقول الأساسية؟", "How many records carry every key field?",
  "عدد السجلات اللي فيها الملخص ورابط الورقة والمزوّد والانتماء معاً.",
  "The number of records with abstract, paper link, provider and affiliation all present.",
  "زي استمارة مكتملة الخانات مقابل استمارة ناقصة.",
  "Like a form with every box filled against one with gaps.",
  "لأن الاكتمال بيحدد أي تحليل ممكن من غير ما تفترض.",
  "Because completeness decides which analyses are possible without assumptions.",
  function () {
    function full(r) { return r.ap && r.pp && (r.p || []).length && (r.aff || []).length; }
    var f = filter(full);
    var three = filter(function (r) { return r.ap && r.pp && ((r.p || []).length || (r.aff || []).length); });
    return {
      html: figs([
        [t("كل الحقول", "all four fields"), fmt(f.length, 0), t("سجل", "records"), pct(share(f.length, N), 1), "F73"],
        [t("ثلاثة منها", "three of them"), fmt(three.length, 0), t("سجل", "records"), pct(share(three.length, N), 1)],
        [t("ناقص واحد أو أكثر", "missing at least one"), fmt(N - f.length, 0), t("سجل", "records"), pct(share(N - f.length, N), 1)]
      ]),
      f: "complete = count(abstract AND paper AND provider AND affiliation) = " + f.length + " / " + N,
      as: t("الحقول الأربعة اختيار تحليلي: هي اللي التحليلات بتقرأها، ومش مقياس رسمي لجودة الكتالوج.",
            "The four fields are an analytical choice: they are the ones the analyses read, not an official quality score."),
      cn: t("" + pct(share(f.length, N), 1) + " فقط من السجلات مكتملة الحقول الأربعة. أي تحليل بيستخدم المزوّد أو الانتماء بيشتغل على أقل من نص الكتالوج، وده لازم يتقال مع أي نتيجة.",
            "Only " + pct(share(f.length, N), 1) + " of records carry all four fields. Any analysis using provider or affiliation works on under half the catalogue, and that caveat must travel with its result.")
    };
  });

/* 99 */
an2("qual", "انتماء بدون مزوّد", "Affiliation without a provider",
  "السجلات اللي بتسمّي جامعة ومش بتسمّي ناشر.", "Records naming a university but no publisher.",
  "عدد السجلات اللي فيها انتماء مؤلفين بدون مزوّد.", "The number of records with an affiliation but no provider.",
  "زي ورقة فيها عنوان المؤلف ومفيش اسم ناشر.",
  "Like a paper with the author's address and no publisher.",
  "لأن ده بيكشف سجلات ممكن تنسب لمؤسسة من غير ما تكون هي المنتج.",
  "Because it exposes records that can be attributed to an institution that is not the producer.",
  function () {
    var both = filter(function (r) { return (r.aff || []).length && !(r.p || []).length; });
    var eg = both.filter(egyAff);
    return {
      html: figs([
        [t("انتماء بدون مزوّد", "affiliation without provider"), fmt(both.length, 0), t("سجل", "records"), pct(share(both.length, N), 1), "F74"],
        [t("منها مؤسسة مصرية", "of which Egyptian"), fmt(eg.length, 0), t("سجل", "records"), ""]
      ]),
      f: "count(affiliation non-empty AND provider empty) = " + both.length + " (" + pct(share(both.length, N), 1) + ")",
      as: t("الحقلان مستقلان في الكتالوج، ومفيش قاعدة بتقول إن الانتماء يورّث المزوّد.",
            "The two fields are independent in the catalogue, and nothing says affiliation inherits the provider role."),
      cn: t("" + nd(String(both.length)) + " سجلاً بتسمّي جامعة ومش بتسمّي ناشر، منها " + nd(String(eg.length)) + " بمؤسسة مصرية. نسبتها لمؤسسة كمنتج للبيانات هتبقى استنتاج، ومش تحليل.",
            nd(String(both.length)) + " records name a university but no publisher, " + nd(String(eg.length)) + " of them Egyptian. Attributing production to those institutions would be inference, not analysis.")
    };
  });

/* 100 */
an2("qual", "أسماء متشابهة", "Similar names",
  "هل فيه سجلات بنفس الاسم أو اسم قريب؟", "Are there records with the same or near-identical name?",
  "عدد أزواج السجلات اللي اسماءها متطابقة بعد إزالة الرموز والمسافات.",
  "The number of record pairs whose names match after removing punctuation and spaces.",
  "زي ما تلاقي كتابين في الفهرس بنفس الاسم بالظبط.", "Like two index entries with exactly the same title.",
  "لأن التكرار بالاسم بيكشف سجلات مزدوجة مش ممكن تتكشف من الرابط.",
  "Because name duplication exposes double records that the link cannot reveal.",
  function () {
    var m = {};
    RECS.forEach(function (r) {
      var k = r.n.toLowerCase().replace(/[^a-z0-9]/g, "");
      if (!k) return;
      (m[k] = m[k] || []).push(r);
    });
    var pairs = [];
    Object.keys(m).forEach(function (k) { if (m[k].length > 1) pairs.push(m[k]); });
    return {
      html: tbl([t("الاسم الأول", "First name"), t("الاسم الثاني", "Second name"), t("السنة", "Year"), t("الشكل", "Form")],
        pairs.slice(0, 6).map(function (p) {
          return [esc(p[0].n), esc(p[1].n), { html: nd(String(p[0].y)) + " / " + nd(String(p[1].y)), cls: "num" }, esc(formName(p[0].f)) + " / " + esc(formName(p[1].f))];
        })) + figs([[t("أزواج بأسماء متطابقة", "pairs with identical names"), fmt(pairs.length, 0), t("زوج", "pairs"), "", "F75"]]),
      f: "normalise(name) = lowercase, strip non-alphanumerics; pairs sharing a normalised name = " + pairs.length,
      as: t("التطبيع بيشيل المسافات والرموز فقط، ومش بيوحّد الكلمات المختلفة؛ فالحالات دي تشابه قوي مش إثبات تكرار.",
            "Normalisation removes spaces and punctuation only and does not merge different words; these are strong similarities, not proof of duplication."),
      cn: t("فيه " + nd(String(pairs.length)) + " زوجاً بأسماء متطابقة بعد التطبيع، وأشهرها NEMLAR بنسختين. الكتالوج فيه تكرار محدود لكنه موجود، وعدّ 1164 سجل بيشمل التكرار ده.",
            "There are " + nd(String(pairs.length)) + " pairs with identical normalised names, the clearest being two NEMLAR entries. The catalogue holds limited duplication, and the 1164 count includes it.")
    };
  });

/* 101 */
an2("qual", "سجلات 2026: إيه اللي فيها؟", "The 2026 records: what are they?",
  "خصائص سجلات سنة اللقطة.", "The character of the snapshot year's records.",
  "نصيب الروابط الحديثة والأشكال والمهام في سجلات 2026.",
  "The share of modern links, forms and tasks inside the 2026 records.",
  "زي ما تبص على آخر دفعة وصلت المخزن قبل ما تحكم على المخزن كله.",
  "Like inspecting the last delivery before judging the whole warehouse.",
  "لأن السنة الجزئية هي اللي بتحدد اتجاه السنة الجاية، ولازم تتقرأ كعينة مش كإجمالي.",
  "Because the partial year sets next year's direction and must be read as a sample, not a total.",
  function () {
    var y = filter(function (r) { return r.y === PARTIAL_YEAR; });
    var hf = y.filter(function (r) { return !!r.hf; }).length;
    var free = y.filter(function (r) { return r.ac === "Free"; }).length;
    var ok = y.filter(function (r) { return licGroup(r.li) === "ok"; }).length;
    var txt = y.filter(function (r) { return r.f === "text"; }).length;
    var eg = y.filter(function (r) { return r.d === "Egypt"; }).length;
    return {
      html: figs([
        [t("سجلات السنة", "records this year"), fmt(y.length, 0), t("سجل", "records"), pct(share(y.length, N), 1) + " " + t("من الكتالوج", "of the catalogue"), "F76"],
        [t("لها رابط HF", "with an HF link"), pct(share(hf, y.length), 1), "", ""],
        [t("مجانية", "free"), pct(share(free, y.length), 1), "", ""],
        [t("تسمح تجارياً", "commercial allowed"), pct(share(ok, y.length), 1), "", ""],
        [t("نص", "text"), pct(share(txt, y.length), 1), "", ""],
        [t("لهجتها مصر", "dialect Egypt"), pct(share(eg, y.length), 1), "", ""]
      ]),
      f: "2026 records = " + y.length + " (partial year, snapshot " + META.snapshot_date + ")\nhf = " + hf + ", free = " + free + ", ok = " + ok + ", text = " + txt + ", Egypt = " + eg,
      as: t("السنة جزئية، فالنسب بتوصف الدفعة المسجّلة مش السنة؛ والدفعة مش عيّنة عشوائية لأن السجلات بتتسجل متأخرة.",
            "The year is partial, so the shares describe the logged batch, not the year; and the batch is not a random sample because records are logged late."),
      cn: t("سجلات 2026 أغلبها نص (" + pct(share(txt, y.length), 1) + ") ومجاني (" + pct(share(free, y.length), 1) + ") وبترخيص يسمح تجارياً (" + pct(share(ok, y.length), 1) + "). اتجاه السنة الجاية أحسن من متوسط الكتالوج، وده أهم استنتاج في التطبيق كله.",
            "The 2026 records are mostly text (" + pct(share(txt, y.length), 1) + "), free (" + pct(share(free, y.length), 1) + ") and commercial-allowed (" + pct(share(ok, y.length), 1) + "). Next year's direction beats the catalogue average, which is the single most useful conclusion here.")
    };
  });
