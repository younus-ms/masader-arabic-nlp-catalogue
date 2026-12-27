/* Part 5 of 6 (e): section «المهام والموضوعات» / Tasks and domains. */
sec("task", "المهام والموضوعات", "Tasks and domains");

/* 33 */
an("task", "أكبر عشر مهام", "The ten largest tasks",
  "المهام العشرة الأكثر تكراراً في الكتالوج.", "The ten most frequent tasks in the catalogue.",
  E("عدد السجلات اللي بتعلن كل مهمة من المهام العشرة الأكبر.",
    "The number of records declaring each of the ten largest tasks.",
    "زي ما تعدّ الأدوات في ورشة: المفكات أكتر حاجة، وده بيقول إيه اللي بيتصلّح أكتر.",
    "Like counting tools in a workshop: screwdrivers dominate, which says what gets repaired most.",
    "لأن أكبر المهام بتقول فين البنية التحتية جاهزة وفين المشروع هيبدأ من الصفر.",
    "Because the largest tasks say where infrastructure exists and where a project starts from nothing."),
  function () {
    var c = countBy(RECS, function (r) { return r.tk; });
    var top = c.slice(0, 10);
    var mt = pick(c, "machine translation"), asr = pick(c, "speech recognition");
    return {
      html: svgBars(top.map(function (x) { return { label: taskName(x.k), v: x.n }; }), { ml: 250, aria: t("أكبر المهام", "largest tasks") }) +
        cap(t("عدد السجلات لكل مهمة من " + nd(String(c.length)) + " مهمة مختلفة في الكتالوج.",
              "Records per task out of " + nd(String(c.length)) + " distinct tasks in the catalogue.")),
      f: "count(Tasks ∋ task), top 10\nmachine translation = " + mt + ", speech recognition = " + asr + "\ndistinct tasks = " + c.length,
      as: t("السجل ممكن يعلن أكثر من مهمة، فالمجموع أكبر من عدد السجلات، ومجموع النسب مش 100%.",
            "A record may declare several tasks, so the total exceeds the record count and the shares do not sum to 100%."),
      cn: t("الترجمة الآلية (" + nd(String(mt)) + ") والتعرف على الكلام (" + nd(String(asr)) + ") هما أكبر مهمتين، وبعدهم نمذجة اللغة والإجابة عن الأسئلة وتحليل المشاعر بـ 94 سجلاً لكل واحدة.",
            "Machine translation (" + nd(String(mt)) + ") and speech recognition (" + nd(String(asr)) + ") lead, followed by language modelling, question answering and sentiment analysis at 94 records each.")
    };
  });

/* 34 */
an("task", "تركّز المهام: أعلى خمسة", "Task concentration: the top five",
  "نصيب أكبر خمس مهام من كل إعلانات المهام.", "The top five tasks' share of all task declarations.",
  E("مجموع إعلانات أكبر خمس مهام كنسبة من مجموع كل الإعلانات.",
    "The sum of the five largest tasks' declarations as a share of all declarations.",
    "زي ما تلاقي نص مبيعات محل من خمس منتجات: المحل ناجح، بس هش.",
    "Like five products carrying half a shop's sales: the shop works, but it is fragile.",
    "لأن التركّز العالي معناه إن أي نقص في مهمة واحدة بيأثر على الكتالوج كله.",
    "Because high concentration means a gap in one task moves the whole catalogue."),
  function () {
    var c = countBy(RECS, function (r) { return r.tk; });
    var tot = c.reduce(function (s, x) { return s + x.n; }, 0);
    var t5 = c.slice(0, 5).reduce(function (s, x) { return s + x.n; }, 0);
    return {
      html: figs([
        [t("كل الإعلانات", "all declarations"), fmt(tot, 0), t("إعلان", "declarations"), nd(String(N)) + " " + t("سجلاً", "records"), "F33"],
        [t("أعلى خمسة", "top five"), fmt(t5, 0), t("إعلان", "declarations"), pct(share(t5, tot), 1), "F34"],
        [t("الباقي", "the rest"), fmt(tot - t5, 0), t("إعلان", "declarations"), nd(String(c.length - 5)) + " " + t("مهمة", "tasks")]
      ]),
      f: "declarations = Σ count(task) = " + tot + "\ntop5 = " + t5 + " / " + tot + " = " + pct(share(t5, tot), 1),
      as: t("العدّ على مستوى الإعلان مش السجل؛ سجل بمهمتين بيساهم في اتنين.",
            "The count is at declaration level, not record level; a record with two tasks contributes to two."),
      cn: t("أعلى خمس مهام بتغطي " + pct(share(t5, tot), 1) + " من كل الإعلانات، والباقي " + nd(String(c.length - 5)) + " مهمة بتتقاسم " + pct(share(tot - t5, tot), 1) + ".",
            "The top five tasks cover " + pct(share(t5, tot), 1) + " of all declarations, and the remaining " + nd(String(c.length - 5)) + " share " + pct(share(tot - t5, tot), 1) + ".")
    };
  });

/* 35 */
an("task", "كام مهمة في السجل الواحد؟", "How many tasks per record?",
  "توزيع عدد المهام لكل سجل.", "The distribution of task counts per record.",
  E("عدد السجلات لكل عدد مهام معلن، من مهمة واحدة لأكثر من خمس.",
    "The number of records for each declared task count, from one to more than five.",
    "زي ما تلاقي كتاب في الفهرس تحت قسم واحد، وكتاب تاني تحت خمسة أقسام.",
    "Like a book indexed under one heading and another under five.",
    "لأن التعدد بيغيّر طريقة قراءة الكتالوج: مش كل سجل غرض واحد.",
    "Because multiplicity changes how the catalogue reads: not every record has one purpose."),
  function () {
    var d = {};
    RECS.forEach(function (r) { var k = (r.tk || []).length; d[k] = (d[k] || 0) + 1; });
    var ks = Object.keys(d).map(Number).sort(function (a, b) { return a - b; });
    var one = d[1] || 0, more = N - one;
    return {
      html: tbl([t("عدد المهام", "Tasks"), t("سجلات", "Records"), t("النسبة", "Share")],
        ks.map(function (k) { return [nd(String(k)), { html: fmt(d[k], 0), cls: "num" }, { html: pct(share(d[k], N), 1), cls: "num" }]; })) +
        figs([[t("سجل بمهمة واحدة", "single-task records"), fmt(one, 0), t("سجل", "records"), pct(share(one, N), 1), "F35"],
          [t("سجل بأكثر من مهمة", "multi-task records"), fmt(more, 0), t("سجل", "records"), pct(share(more, N), 1)]]),
      f: "records_with_1_task = " + one + " (" + pct(share(one, N), 1) + ")\nrecords_with_more = " + more + " (" + pct(share(more, N), 1) + ")",
      as: t("مخطط الكتالوج بيسمح بخمس مهام كحد أقصى، وفيه 8 سجلات فوق الخمس (أعلاها 20 مهمة)، ودي مخالفة مسجلة في تحليل جودة السجل.",
            "The schema allows at most five tasks, and eight records exceed that (the largest declares 20), a violation recorded in the record-quality analysis."),
      cn: t("" + pct(share(one, N), 1) + " من السجلات بمهمة واحدة، والباقي متعدد. الكتالوج في أغلبه سجلات غرض واحد، وده بيسهّل التقييم لكنه بيقلل إعادة الاستخدام.",
            pct(share(one, N), 1) + " of records declare one task and the rest are multi-task. The catalogue is mostly single-purpose, which eases evaluation but limits reuse.")
    };
  });

/* 36 */
an("task", "المهام النادرة: مرة واحدة", "Rare tasks: appearing once",
  "المهام اللي لها سجل واحد فقط.", "Tasks with exactly one record.",
  E("عدد المهام اللي بتظهر في سجل واحد فقط، وأسماؤها.",
    "The number of tasks appearing in exactly one record, and their names.",
    "زي ما تلاقي رف كامل في مكتبة فيه كتاب واحد: الرف موجود، والمعرفة عليه رفيعة.",
    "Like a whole shelf in a library holding one book: the shelf exists, the knowledge on it is thin.",
    "لأن المهام النادرة هي اللي بتوقف مشروع متخصص، ومحدش بيلاحظها في الإجماليات.",
    "Because rare tasks are what stop a specialised project, and totals never show them."),
  function () {
    var c = countBy(RECS, function (r) { return r.tk; });
    var ones = c.filter(function (x) { return x.n === 1; });
    return {
      html: figs([
        [t("مهام بسجل واحد", "tasks with one record"), fmt(ones.length, 0), t("مهمة", "tasks"), t("من " + c.length, "of " + c.length), "F36"],
        [t("نصيبها", "their share of tasks"), pct(share(ones.length, c.length), 1), "", ""]
      ]) + cap(t("أسماء المهام النادرة: " + esc(ones.map(function (x) { return taskName(x.k); }).join(" · ")),
              "The rare tasks by name: " + esc(ones.map(function (x) { return taskName(x.k); }).join(" · ")))),
      f: "tasks_with_one_record = " + ones.length + " of " + c.length + " = " + pct(share(ones.length, c.length), 1),
      as: t("مهمة بسجل واحد معناها إن فيه ورقة واحدة بس في الكتالوج تغطيها؛ مش معناها إنها غير مهمة.",
            "A task with one record means only one paper in the catalogue covers it, not that it is unimportant."),
      cn: t("" + nd(String(ones.length)) + " مهمة من " + nd(String(c.length)) + " لها سجل واحد فقط. لو مشروعك في واحدة منها، فأنت مش هتلاقي أساس، وهتبني من الصفر.",
            nd(String(ones.length)) + " of " + nd(String(c.length)) + " tasks have a single record. If your project sits on one of them, you will find no base and will build from scratch.")
    };
  });

/* 37 */
an("task", "الموضوعات: «عام» بتاكل الكيكة", "Domains: “general” eats the cake",
  "توزيع الموضوعات ونصيب «عام».", "The domain split and “general”'s share.",
  E("عدد السجلات في كل موضوع، ونصيب «عام» من الكتالوج.",
    "The number of records per domain and “general”'s share of the catalogue.",
    "زي ما تلاقي 70% من منتجات محل مكتوب عليها «منوع»: المحل مليان، والرفوف مش متخصصة.",
    "Like 70% of a shop's goods labelled “assorted”: the shop is full, the shelves are not specialised.",
    "لأن نصيب «عام» العالي معناه إن البيانات جاهزة للنماذج العامة، ومش جاهزة لتطبيق متخصص.",
    "Because a high general share means the data suits general models and not a specialised application."),
  function () {
    var c = countBy(RECS, function (r) { return r.dom; });
    var gen = pick(c, "general");
    var spec = N - gen;
    return {
      html: svgBars(c.slice(0, 12).map(function (x) { return { label: domainName(x.k), v: x.n, color: x.k === "general" ? COLORS[2] : COLORS[0] }; }), { ml: 200, aria: t("الموضوعات", "domains") }) +
        figs([
          [t("«عام»", "general"), fmt(gen, 0), t("سجل", "records"), pct(share(gen, N), 1), "F37"],
          [t("موضوع متخصص", "a specialised domain"), fmt(spec, 0), t("سجل", "records"), pct(share(spec, N), 1)],
          [t("موضوعات مختلفة", "distinct domains"), fmt(c.length, 0), t("موضوع", "domains"), ""]
        ]),
      f: "general = " + gen + " / " + N + " = " + pct(share(gen, N), 1) + "\nspecialised = " + N + " − " + gen + " = " + spec,
      as: t("السجل ممكن يكون في أكثر من موضوع، فالسجلات المتخصصة هنا هي اللي مش معلّمة «عام» ولو كانت معلّمة بموضوع آخر كمان.",
            "A record can carry several domains, so “specialised” here means not marked general, even if it also carries another domain."),
      cn: t("«عام» بيغطي " + pct(share(gen, N), 1) + " من الكتالوج. باقي الـ 19 موضوعاً بيتقاسموا " + pct(share(spec, N), 1) + "، وأكبرها الأخبار والمجتمع والثقافة.",
            "“General” covers " + pct(share(gen, N), 1) + " of the catalogue. The other 19 domains share " + pct(share(spec, N), 1) + ", led by news, society and culture.")
    };
  });

/* 38 */
an("task", "المواضيع المتخصصة: صحة وقانون ودين", "Specialised domains: health, law, religion",
  "المواضيع المتخصصة وعددها ونصيب مصر منها.", "The specialised domains, their size and Egypt's share.",
  E("عدد السجلات في الصحة والقانون والدين والتمويل، وكم منها لهجته مصر.",
    "Records in health, law, religion and finance, and how many of them are Egyptian.",
    "زي ما تدور على مراجع طبية في مكتبة عامة: موجودة، بس في رف واحد صغير.",
    "Like hunting medical references in a general library: they exist, on one small shelf.",
    "لأن التطبيقات المتخصصة هي اللي بتدرّ فلوس، والبيانات المتخصصة هي أول ما بيغيب.",
    "Because specialised applications are what earn, and specialised data is the first thing missing."),
  function () {
    var doms = ["health", "law", "religion", "finance", "education"];
    var rows = doms.map(function (d) {
      var rs = filter(function (r) { return (r.dom || []).indexOf(d) >= 0; });
      var eg = rs.filter(function (r) { return r.d === "Egypt"; }).length;
      return [esc(domainName(d)), { html: fmt(rs.length, 0), cls: "num" }, { html: fmt(eg, 0), cls: "num" },
        { html: pct(share(rs.length, N), 1), cls: "num" }];
    });
    var health = filter(function (r) { return (r.dom || []).indexOf("health") >= 0; }).length;
    return {
      html: tbl([t("الموضوع", "Domain"), t("سجلات", "Records"), t("منها مصر", "of which Egypt"), t("النسبة", "Share")], rows) +
        cap(t("«منها مصر» بمعنى حقل اللهجة = Egypt فقط، مش التعريف الأوسع.",
              "“Of which Egypt” means the Dialect field is Egypt only, not the wider definition.")),
      f: "count(Domain ∋ d) and count(Domain ∋ d AND Dialect = Egypt)\nhealth = " + health + " (" + pct(share(health, N), 1) + ")",
      as: t("الحقل بيسمح بأكثر من موضوع، فالسجل ممكن يظهر في صفين.",
            "The field allows several domains, so one record can appear in two rows."),
      cn: t("الصحة " + nd(String(health)) + " سجلاً (" + pct(share(health, N), 1) + ") والقانون والدين والتمويل كلهم أقل من 70 سجلاً. الحصة المصرية في كل موضوع متخصص أقل من عشرة سجلات.",
            "Health holds " + nd(String(health)) + " records (" + pct(share(health, N), 1) + "), and law, religion and finance all sit below 70. Egypt's share in every specialised domain is under ten records.")
    };
  });

/* 39 */
an("task", "من أين جاء المحتوى؟", "Where the content came from",
  "توزيع حقل المصدر.", "The Source field's split.",
  E("عدد السجلات لكل مصدر محتوى، وأكبر مصدر.",
    "The number of records per content source, and the largest one.",
    "زي ما تقول مية الزجاجة من بئر ولا من شبكة: نفس السائل، مصدر مختلف، وثقة مختلفة.",
    "Like water from a well or the mains: the same liquid, a different source, a different trust.",
    "لأن مصدر المحتوى بيحدد المخاطر القانونية والخصوصية قبل أي تدريب.",
    "Because the content source sets the legal and privacy risk before any training."),
  function () {
    var c = countBy(RECS, function (r) { return r.src; });
    var pd = pick(c, "public datasets"), sm = pick(c, "social media");
    return {
      html: svgBars(c.slice(0, 12).map(function (x) { return { label: sourceName(x.k), v: x.n }; }), { ml: 210, aria: t("مصادر المحتوى", "content sources") }) +
        cap(t("عدد السجلات لكل مصدر؛ السجل ممكن يعلن أكثر من مصدر.",
              "Records per source; a record may declare more than one source.")),
      f: "top sources: public datasets " + pd + ", social media " + sm + "\ndistinct sources = " + c.length,
      as: t("السجل بيعلن مصدره المعلن، مش بالضرورة المصدر الحقيقي لكل عنصر جواه.",
            "A record declares its stated source, not necessarily the true source of every item inside it."),
      cn: t("أكبر مصدر هو «بيانات عامة أخرى» (" + nd(String(pd)) + ")، وبعده وسائل التواصل (" + nd(String(sm)) + "). ثلث الكتالوج تقريباً محتواه من الويب أو التواصل، وده بيحمّل مخاطر خصوصية.",
            "The largest source is other public datasets (" + nd(String(pd)) + "), then social media (" + nd(String(sm)) + "). About a third of the catalogue comes from the web or social media, which carries privacy risk.")
    };
  });
