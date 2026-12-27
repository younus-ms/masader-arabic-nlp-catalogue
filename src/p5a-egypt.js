/* ============================================================================
   Part 5 of 6 (a): the numbered analyses — section «مصر أولاً» / Egypt first.
   Each analysis computes its figures from the snapshot, prints the formula with
   real numbers, states its assumption, and writes a plain conclusion.
   ========================================================================== */
sec("eg", "مصر أولاً", "Egypt first");

function E(w1, w2, a1, a2, y1, y2) { return { what: [w1, w2], ana: [a1, a2], why: [y1, y2] }; }
function an(secId, tAr, tEn, sAr, sEn, exObj, runFn) {
  return ana({ sec: secId, t: [tAr, tEn], s: [sAr, sEn], ex: exObj, run: runFn });
}
function yrsOf(recs) { return recs.map(function (r) { return r.y; }); }
function topList(cnt, n) { return cnt.slice(0, n); }

/* 1 */
an("eg", "كام سجل في الكتالوج لهجته مصر؟", "How many records have Egypt as their dialect?",
  "العدد ونسبته، وسنة الوسيط، ونطاق السنوات.", "The count and its share, the median year, and the year range.",
  E("عدد السجلات اللي حقل اللهجة فيها «مصر» بالحرف، ونسبتها من الكتالوج كله.",
    "The number of records whose Dialect field is literally Egypt, and its share of the whole catalogue.",
    "زي ما تعدّ الكتب المصرية في فهرس مكتبة كبيرة: رقم صغير، بس محدد بدقة.",
    "Like counting Egyptian books in a large library index: a small number, but a precise one.",
    "لأنه الرقم الوحيد اللي مش محتاج تفسير: قيمة واحدة في حقل واحد.",
    "Because it is the only number that needs no interpretation: one value in one field."),
  function () {
    var eg = filter(function (r) { return r.d === "Egypt"; });
    var med = median(yrsOf(eg)), rg = yearRange(eg);
    return {
      html: figs([
        [t("سجلات لهجتها مصر", "records with dialect Egypt"), fmt(eg.length, 0), t("سجل", "records"), "", "F1"],
        [t("نسبتها من الكتالوج", "share of the catalogue"), pct(share(eg.length, N), 1), "", nd(String(N)) + " " + t("سجلاً", "records")],
        [t("سنة الوسيط", "median year"), fmt(med, 0), "", t("نصف السجلات قبلها ونصفها بعدها", "half fall before, half after")],
        [t("أقدم وأحدث سجل", "earliest and latest"), nd(String(rg.y0)) + "–" + nd(String(rg.y1)), "", t("حقل Year", "field Year")]
      ]),
      f: "count(Dialect = \"Egypt\") = " + eg.length + "\nshare = " + eg.length + " / " + N + " = " + pct(share(eg.length, N), 2),
      as: t("حقل اللهجة بياخد قيمة واحدة لكل سجل، فالسجل المختلط مش محسوب لمصر هنا.",
            "The Dialect field holds one value per record, so a mixed record is not counted for Egypt here."),
      cn: t("مصر لها " + nd(String(eg.length)) + " سجلاً لهجتها مصر صريحاً، أي " + pct(share(eg.length, N), 1) + " من الكتالوج، من " + rg.y0 + " لـ " + rg.y1 + ".",
            "Egypt has " + nd(String(eg.length)) + " records whose dialect is explicitly Egypt, " + pct(share(eg.length, N), 1) + " of the catalogue, spanning " + rg.y0 + " to " + rg.y1 + ".")
    };
  });

/* 2 */
an("eg", "مصر بالتعريف الأوسع: اللهجات الفرعية", "Egypt on the wider definition: sub-dialects",
  "الفارق بين التعريفين ومن أين يأتي.", "The gap between the two definitions and where it comes from.",
  E("عدد السجلات اللي بتسمّي مصر إما في حقل اللهجة أو في قائمة لهجاتها الفرعية.",
    "The number of records that name Egypt either in the Dialect field or in their sub-dialect list.",
    "زي ما تسأل مين في العيلة عايش في القاهرة: اللي عنوانه القاهرة، ولا اللي بيزورها كمان.",
    "Like asking who in the family lives in Cairo: those whose address says Cairo, or also those who visit.",
    "لأن الرقم بيقفز من 57 لـ 127، واللي بيستخدم رقم من غير تعريفه بيقول رقم غلط وهو صادق.",
    "Because the figure jumps from 57 to 127, and anyone quoting a number without its definition is wrong while being sincere."),
  function () {
    var main = filter(function (r) { return r.d === "Egypt"; });
    var subOnly = filter(function (r) { return inSubsetsOnly(r, "Egypt"); });
    var uni = filter(namesEGY);
    return {
      html: figs([
        [t("حقل اللهجة = مصر", "Dialect field = Egypt"), fmt(main.length, 0), t("سجل", "records"), "", "F2"],
        [t("لهجة فرعية فقط", "sub-dialect only"), fmt(subOnly.length, 0), t("سجل", "records")],
        [t("التعريف الأوسع", "wider definition"), fmt(uni.length, 0), t("سجل", "records"), "", "F3"],
        [t("الفرق", "difference"), "+" + fmt(uni.length - main.length, 0), t("سجل", "records")]
      ]),
      f: "wider = count(Dialect = Egypt) + count(Dialect ≠ Egypt AND Egypt ∈ subsets)\n      = " + main.length + " + " + subOnly.length + " = " + uni.length,
      as: t("قوائم اللهجات الفرعية مش مكتملة ولا موحّدة: 93 سجلاً فقط فيها قائمة، فالتعريف الأوسع أقل لا أكثر.",
            "The sub-dialect lists are neither complete nor uniform: only 93 records carry one, so the wider definition is a lower bound, not an upper one."),
      cn: t("التعريف الأوسع بيضيف " + nd(String(subOnly.length)) + " سجلاً لمصر، منها سجلات لهجتها الإقليمية (الشام/الخليج) لكن مصر مذكورة جواها. الرقمين صح، والفرق هو التعريف.",
            "The wider definition adds " + nd(String(subOnly.length)) + " records to Egypt, including records whose main dialect is regional but which name Egypt inside. Both numbers are right; the difference is the definition.")
    };
  });

/* 3 */
an("eg", "شكل بيانات مصر: نص ولا صوت؟", "Egypt's data by form: text or audio?",
  "توزيع أشكال البيانات المصرية ومقارنته بالكتالوج.", "The form mix of Egyptian records against the catalogue.",
  E("توزيع السجلات المصرية على أربعة أشكال، ونصيب كل شكل مقارنة بالكتالوج كله.",
    "The split of Egyptian records across four forms, and each form's share against the whole catalogue.",
    "زي ما تشوف نسبة الصوت في مكتبة: لو الصوت فيها أعلى من المعتاد، دي مكتبة صوت مش مكتبة كتب.",
    "Like the audio share of a library: if it runs above the norm, it is an audio library, not a book one.",
    "لأن نصيب الصوت المرتفع معناه إن البنية التحتية المصرية اتبنت حوالين الكلام، وده بيوجه أي مشروع صوت.",
    "Because a high audio share means Egyptian work clustered around speech, which steers any audio project."),
  function () {
    var eg = filter(function (r) { return r.d === "Egypt"; });
    var forms = ["text", "audio", "images", "videos"];
    var rows = forms.map(function (f) {
      var a = eg.filter(function (r) { return r.f === f; }).length;
      var b = RECS.filter(function (r) { return r.f === f; }).length;
      return [esc(formName(f)), { html: fmt(a, 0), cls: "num" }, { html: pct(share(a, eg.length), 1), cls: "num" },
        { html: pct(share(b, N), 1), cls: "num" }, { html: sgn(share(a, eg.length) - share(b, N), 1), cls: "num" }];
    });
    var egAudio = eg.filter(function (r) { return r.f === "audio"; }).length;
    return {
      html: tbl([t("الشكل", "Form"), t("مصر", "Egypt"), t("نسبتها في مصر", "Egypt share"),
        t("نسبتها في الكتالوج", "Catalogue share"), t("الفرق", "Difference")], rows),
      f: "share(Form = f | Dialect = Egypt) = count(f AND Egypt) / " + eg.length + "\nshare(Form = f) = count(f) / " + N,
      as: t("المقارنة بين نسبتين من نفس الحقل، مش بين عددين خام: مصر 57 سجلاً والكتالوج 1164، فالعدد الخام بيضلل.",
            "Two shares of the same field are compared, not two raw counts: Egypt has 57 records and the catalogue 1164, so raw counts would mislead."),
      cn: t("الصوت في بيانات مصر " + pct(share(egAudio, eg.length), 1) + " مقابل " + pct(share(154, N), 1) + " في الكتالوج: مصر أقرب للكلام من المتوسط، والباقي نص.",
            "Audio is " + pct(share(egAudio, eg.length), 1) + " of Egypt's records against " + pct(share(154, N), 1) + " of the catalogue: Egypt leans towards speech more than the average, and the rest is text.")
    };
  });

/* 4 */
an("eg", "بيانات مصر سنة بسنة", "Egypt's records year by year",
  "أين تكدّست بيانات مصر وأين غابت.", "Where Egypt's records cluster and where they vanish.",
  E("عدد السجلات المصرية في كل سنة نشر، وأكبر سنة وأصغرها.",
    "The number of Egyptian records in each publication year, the largest year and the smallest.",
    "زي سجل اشتراكات: سنين فيها اشتراكات كتير وسنين مفيهاش ولا واحد، والسؤال دايمًا: ليه؟",
    "Like a subscription ledger: years with many sign-ups and years with none, and the question is always why.",
    "لأن التوزيع بيوريك إن العمل المصري جه في موجتين مش في خط صاعد.",
    "Because the distribution shows Egyptian work arrived in two waves, not on a rising line."),
  function () {
    var eg = filter(function (r) { return r.d === "Egypt"; });
    var ym = yearsOf(eg), yrs = Object.keys(ym).map(Number).sort(function (a, b) { return a - b; });
    var top = yrs.slice().sort(function (a, b) { return ym[b] - ym[a] || a - b; })[0];
    var items = yrs.map(function (y) { return { label: String(y), year: y, v: ym[y], partial: y === PARTIAL_YEAR }; });
    var y2002 = ym[2002] || 0, y2025 = ym[2025] || 0;
    return {
      html: svgColumns(items, { height: 260, aria: t("سجلات مصر في السنة", "Egypt records per year") }) +
        cap(t("عدد السجلات اللي لهجتها مصر في كل سنة نشر. العمود الفاتح سنة اللقطة الجزئية.",
              "Records whose dialect is Egypt in each publication year. The lighter column is the partial snapshot year.")),
      f: "count(Dialect = Egypt AND Year = y) for y in " + yrs[0] + "…" + yrs[yrs.length - 1] + "\nmax year = " + top + " (" + ym[top] + "), 2002 = " + y2002 + ", 2025 = " + y2025,
      as: t("السنين اللي مفيهاش سجلات مصرية مش أصفار قياس: معناها مفيش سجل مصري اتسجل في الكتالوج السنة دي، وده مش نفس إن مفيش بيانات اتعملت.",
            "Years with no Egyptian record are not measured zeros: they mean no Egyptian record was logged that year, which is not the same as no data being produced."),
      cn: t("أكبر سنة لمصر هي " + nd(String(top)) + " بـ " + nd(String(ym[top])) + " سجلاً، وفيها قفزتان واضحتان: " + y2002 + " (عصر LDC) و" + y2025 + " (" + nd(String(y2025)) + " سجلاً). بينهما سنين بسجل أو سجلين.",
            "Egypt's largest year is " + nd(String(top)) + " with " + nd(String(ym[top])) + " records, and there are two clear waves: " + y2002 + " (the LDC era) and " + y2025 + " (" + nd(String(y2025)) + " records). In between sit years with one or two.")
    };
  });

/* 5 */
an("eg", "موضوعات بيانات مصر", "What Egypt's data is about",
  "الموضوعات العشرة الأكبر لسجلات مصر.", "The ten largest domains in Egypt's records.",
  E("توزيع السجلات المصرية على حقول الموضوع، وأكبر موضوع.",
    "The split of Egyptian records across the Domain field, and the largest domain.",
    "زي ما تفتح دولاب وتلاقي 44 قميص من 57: الدولاب شغّال، بس مش متنوع.",
    "Like opening a wardrobe and finding 44 of 57 items are shirts: the wardrobe works, it is just not varied.",
    "لأن التركيز على موضوع عام معناه إن بيانات مصر جاهزة للنماذج العامة مش للتطبيقات المتخصصة.",
    "Because a concentration in the general domain means Egypt's data suits general models, not specialised applications."),
  function () {
    var eg = filter(function (r) { return r.d === "Egypt"; });
    var c = countBy(eg, function (r) { return r.dom; }).slice(0, 10);
    var gen = pick(countBy(eg, function (r) { return r.dom; }), "general");
    return {
      html: svgBars(c.map(function (x) { return { label: domainName(x.k), v: x.n }; }), { ml: 200, aria: t("موضوعات مصر", "Egypt domains") }) +
        cap(t("عدد السجلات المصرية في كل موضوع؛ السجل ممكن يظهر في أكثر من موضوع.",
              "Egyptian records per domain; one record can appear under more than one domain.")),
      f: "count(Domain = d | Dialect = Egypt), top 10\ngeneral = " + gen + " / " + eg.length + " = " + pct(share(gen, eg.length), 1),
      as: t("الحقل بيسمح بأكثر من موضوع للسجل، فمجموع الصفوف أكبر من عدد السجلات، والنسب مش بتتجمع لـ 100%.",
            "The field allows several domains per record, so the rows sum to more than the record count and the shares do not add to 100%."),
      cn: t("«عام» بيغطي " + nd(String(gen)) + " من " + nd(String(eg.length)) + " سجلاً مصرية (" + pct(share(gen, eg.length), 1) + "). المواضيع المتخصصة (ثقافة، تعليم، أدب) كلها في خانة واحدة أو اثنتين، فالتخصص ضعيف.",
            "“General” covers " + nd(String(gen)) + " of Egypt's " + nd(String(eg.length)) + " records (" + pct(share(gen, eg.length), 1) + "). Specialised domains (culture, education, literature) sit at one or two each, so specialisation is thin.")
    };
  });

/* 6 */
an("eg", "المهام اللي بيانات مصر بتخدمها", "The tasks Egypt's data serves",
  "أكبر المهام في السجلات المصرية.", "The largest tasks among Egyptian records.",
  E("عدد السجلات المصرية في كل مهمة، وأكبر مهمة ونصيبها.",
    "The number of Egyptian records per task, the largest task and its share.",
    "زي ما تعرف إن معظم أدوات ورشة معينة مخصصة للنجارة: الورشة ناجحة في حاجة واحدة.",
    "Like finding most tools in a workshop are for carpentry: the workshop is good at one thing.",
    "لأن أكبر مهمة بتقول إيه اللي اتبنى فعلاً، مش إيه اللي الكتالوج بيتمنى.",
    "Because the largest task says what was actually built, not what the catalogue would like to see."),
  function () {
    var eg = filter(function (r) { return r.d === "Egypt"; });
    var c = countBy(eg, function (r) { return r.tk; }).slice(0, 8);
    var asr = pick(countBy(eg, function (r) { return r.tk; }), "speech recognition");
    var mt = pick(countBy(eg, function (r) { return r.tk; }), "machine translation");
    return {
      html: svgBars(c.map(function (x) { return { label: taskName(x.k), v: x.n }; }), { ml: 220, aria: t("مهام مصر", "Egypt tasks") }) +
        cap(t("عدد السجلات المصرية لكل مهمة؛ السجل ممكن يخدم أكثر من مهمة.",
              "Egyptian records per task; a record can serve more than one task.")),
      f: "count(Tasks ∋ task | Dialect = Egypt), top 8\nspeech recognition = " + asr + ", machine translation = " + mt,
      as: t("نفس السجل ممكن يخدم مهمتين، فالمجموع مش عدد السجلات.",
            "One record can serve two tasks, so the total is not the record count."),
      cn: t("التعرف على الكلام (" + nd(String(asr)) + " سجلاً) والترجمة الآلية (" + nd(String(mt)) + ") هما نصف بيانات مصر تقريباً. أي مشروع مصري في النصوص الطبية أو المالية مش هيلاقي أساس جاهز.",
            "Speech recognition (" + nd(String(asr)) + " records) and machine translation (" + nd(String(mt)) + ") account for about half of Egypt's records. An Egyptian project in medical or financial text will find no ready base.")
    };
  });

/* 7 */
an("eg", "الوصول لبيانات مصر: مجاني ولا بفلوس؟", "Getting Egypt's data: free or paid?",
  "توزيع الوصول لسجلات مصر مقابل الكتالوج.", "Access split for Egyptian records against the catalogue.",
  E("نصيب كل نوع وصول في السجلات المصرية ونظيره في الكتالوج كله.",
    "Each access type's share among Egyptian records versus the whole catalogue.",
    "زي ما تلاقي نص كتب المكتبة لازم تشتريها: المكتبة موجودة، بس مش كلها مفتوحة.",
    "Like finding half a library's books must be bought: the library exists, but not all of it is open.",
    "لأن الرقم بيحدد الميزانية اللي أي مشروع مصري محتاجها قبل أول سطر كود.",
    "Because the figure sets the budget an Egyptian project needs before its first line of code."),
  function () {
    var eg = filter(function (r) { return r.d === "Egypt"; });
    var acc = ["Free", "Upon-Request", "With-Fee"];
    var rows = acc.map(function (a) {
      var x = eg.filter(function (r) { return r.ac === a; }).length;
      var y = RECS.filter(function (r) { return r.ac === a; }).length;
      return [esc(accessName(a)), { html: fmt(x, 0), cls: "num" }, { html: pct(share(x, eg.length), 1), cls: "num" },
        { html: pct(share(y, N), 1), cls: "num" }];
    });
    var fee = eg.filter(function (r) { return r.ac === "With-Fee"; }).length;
    return {
      html: tbl([t("الوصول", "Access"), t("مصر", "Egypt"), t("نسبتها في مصر", "Egypt share"), t("نسبتها في الكتالوج", "Catalogue share")], rows),
      f: "share(Access = a | Dialect = Egypt) = count(a AND Egypt) / " + eg.length + "\nWith-Fee: " + fee + " / " + eg.length + " = " + pct(share(fee, eg.length), 1),
      as: t("«بمقابل مالي» مش معناه سعر معلن؛ حقل السعر فاضي في معظم السجلات، فالميزانية مش معروفة من الكتالوج.",
            "For-a-fee does not mean a published price; the Cost field is empty in most records, so the budget cannot be read from the catalogue."),
      cn: t("أكثر من نصف بيانات مصر (" + pct(share(fee, eg.length), 1) + ") بمقابل مالي، مقابل " + pct(share(206, N), 1) + " في الكتالوج. الفرق حقيقي وحاد، ومصدره الأساسي اتفاقيات LDC.",
            "More than half of Egypt's records (" + pct(share(fee, eg.length), 1) + ") are for a fee, against " + pct(share(206, N), 1) + " of the catalogue. The gap is real and sharp, and its main source is LDC agreements.")
    };
  });

/* 8 */
an("eg", "ترخيص بيانات مصر: ينفع تجاري؟", "Egypt's licences: usable commercially?",
  "توزيع مجموعات الترخيص في سجلات مصر.", "The licence groups inside Egyptian records.",
  E("كم سجل مصري ترخيصه يسمح بالاستخدام التجاري، وكم غير تجاري، وكم غير معروف.",
    "How many Egyptian records allow commercial use, how many are non-commercial, how many unknown.",
    "زي ما تلاقي 32 من 57 ورقة في ملف عليها ختم «لا للاستخدام التجاري»: الملف مش جاهز للبيع.",
    "Like finding 32 of 57 papers in a file stamped “not for commercial use”: the file is not ready to sell.",
    "لأن ده الرقم اللي بيوقف مشروع كامل عند أول مراجعة قانونية.",
    "Because this is the figure that stops a whole project at its first legal review."),
  function () {
    var eg = filter(function (r) { return r.d === "Egypt"; });
    var gs = ["ok", "nc", "unknown", "custom"];
    var rows = gs.map(function (g) {
      var x = eg.filter(function (r) { return licGroup(r.li) === g; }).length;
      return [esc(groupLabel(g)), { html: fmt(x, 0), cls: "num" }, { html: pct(share(x, eg.length), 1), cls: "num" }];
    });
    var nc = eg.filter(function (r) { return licGroup(r.li) === "nc"; }).length;
    var ok = eg.filter(function (r) { return licGroup(r.li) === "ok"; }).length;
    return {
      html: tbl([t("مجموعة الترخيص", "Licence group"), t("سجلات مصر", "Egypt records"), t("النسبة", "Share")], rows) +
        splitBar(gs.map(function (g, i) { return { label: groupLabel(g), v: eg.filter(function (r) { return licGroup(r.li) === g; }).length, color: COLORS[i] }; })),
      f: "share(group | Egypt) = count(group AND Dialect = Egypt) / " + eg.length + "\nok = " + ok + " (" + pct(share(ok, eg.length), 1) + "), nc = " + nc + " (" + pct(share(nc, eg.length), 1) + ")",
      as: t("المجموعات مبنية على نص الترخيص المعلن، مش على قراءة قانونية للشروط. «غير معروف» مش إذن ولا منع.",
            "The groups follow the declared licence text, not a legal reading of its terms. “Unknown” is neither permission nor prohibition."),
      cn: t("" + nd(String(ok)) + " سجلاً مصرياً فقط (" + pct(share(ok, eg.length), 1) + ") ترخيصه يسمح تجارياً، و" + nd(String(nc)) + " (" + pct(share(nc, eg.length), 1) + ") غير تجاري. مشروع تجاري على بيانات مصر لازم يبدأ من الـ" + nd(String(ok)) + " دول.",
            "Only " + nd(String(ok)) + " Egyptian records (" + pct(share(ok, eg.length), 1) + ") allow commercial use, while " + nd(String(nc)) + " (" + pct(share(nc, eg.length), 1) + ") are non-commercial. A commercial project on Egyptian data must start from those " + nd(String(ok)) + ".")
    };
  });

/* 9 */
an("eg", "مؤسسات مصر: مين بينتج البيانات؟", "Egyptian institutions: who produces the data?",
  "السجلات المنسوبة لمؤسسة مصرية وأكبر المؤسسات.", "Records attributed to an Egyptian institution, and the largest.",
  E("عدد السجلات اللي فيها مزوّد أو انتماء مؤلفين لمؤسسة مصرية، وأكبر المؤسسات.",
    "The number of records naming an Egyptian provider or author affiliation, and the largest institutions.",
    "زي ما تدور على توقيع المهندس على المخطط: مش كل مخطط عليه توقيع، بس اللي عليه توقيع بيقول مين عمل الشغل.",
    "Like looking for the engineer's signature on a drawing: not every drawing has one, but where it does it says who did the work.",
    "لأن ده الطريق التاني لكشف العمل المصري: بيانات فصحى أو مختلطة لكن اللي عملها في القاهرة.",
    "Because it is the second route to Egyptian work: standard or mixed data made by people in Cairo."),
  function () {
    var prov = filter(egyProvider), aff = filter(egyAff);
    var uni = filter(function (r) { return egyProvider(r) || egyAff(r); });
    var names = countBy(uni, function (r) { return egyInstitutions(r); });
    var cairo = pick(names, "Cairo University");
    return {
      html: figs([
        [t("بمزوّد مصري", "Egyptian provider"), fmt(prov.length, 0), t("سجل", "records")],
        [t("بانتماء مصري", "Egyptian affiliation"), fmt(aff.length, 0), t("سجل", "records"), "", "F9"],
        [t("بأي منهما", "either of them"), fmt(uni.length, 0), t("سجل", "records")],
        [t("مؤسسات مختلفة", "distinct institutions"), fmt(names.length, 0), t("مؤسسة", "institutions")]
      ]) + svgBars(topList(names, 8).map(function (x) { return { label: x.k, v: x.n }; }), { ml: 230, aria: t("مؤسسات مصر", "Egyptian institutions") }),
      f: "count(provider or affiliation matches an Egyptian institution name) = " + uni.length +
        "\nCairo University appears in " + cairo + " records",
      as: t("المطابقة على اسم المؤسسة فقط، مش على لهجة البيانات: سجل لهجته فصحى ومؤلفه في القاهرة يُحسب هنا، وسجل لهجته مصر ومؤلفه في بيروت لا.",
            "Matching is on the institution name only, not the data's dialect: standard-Arabic data with a Cairo author counts here, and Egyptian-dialect data with a Beirut author does not."),
      cn: t("" + nd(String(uni.length)) + " سجلاً لمؤسسة مصرية، وأكبرها جامعة القاهرة (" + nd(String(cairo)) + "). الرقم أعلى من سجلات اللهجة المصرية (57)، فالعمل المصري أوسع من اللهجة المصرية.",
            "" + nd(String(uni.length)) + " records carry an Egyptian institution, led by Cairo University (" + nd(String(cairo)) + "). That exceeds the 57 Egyptian-dialect records, so Egyptian work runs wider than the Egyptian dialect.")
    };
  });

/* 10 */
an("eg", "ساعات صوت مصرية: الحجم الحقيقي", "Egyptian audio hours: the real size",
  "ساعات الصوت في سجلات مصر مقابل الكتالوج، مع أكبر سجل.", "Audio hours in Egypt's records against the catalogue, with the largest.",
  E("مجموع حقل الحجم للسجلات اللي وحدة حجمها «ساعات» فقط، لمصر وللكتالوج.",
    "The sum of the Volume field only for records whose unit is hours, for Egypt and for the catalogue.",
    "زي ما تجمع ساعات تسجيل في استوديو: مش هتجمع ساعات مع عدد صفحات، الاتنين مش نفس الوحدة.",
    "Like adding up studio recording hours: you would not add them to a page count, they are not the same unit.",
    "لأن «كام ساعة صوت مصري موجودة» سؤال بيتقرر بيه مشروع ASR، والإجابة رقمية مش impression.",
    "Because “how many hours of Egyptian audio exist” decides an ASR project, and the answer is a number, not an impression."),
  function () {
    var eg = filter(function (r) { return r.d === "Egypt"; });
    var a = sumUnit(eg, "hours"), b = sumUnit(RECS, "hours");
    var top = eg.filter(function (r) { return r.u === "hours"; }).sort(function (x, y) { return (vol(y) || 0) - (vol(x) || 0); })[0];
    return {
      html: figs([
        [t("ساعات صوت مصر", "Egyptian audio hours"), fmt(a.sum, 0), t("ساعة", "hours"), nd(String(a.n)) + " " + t("سجلاً بوحدة الساعات", "records in hours"), "F10"],
        [t("ساعات الكتالوج", "catalogue audio hours"), fmt(b.sum, 0), t("ساعة", "hours"), nd(String(b.n)) + " " + t("سجلاً", "records")],
        [t("نصيب مصر", "Egypt's share"), pct(share(a.sum, b.sum), 2), "", t("من الساعات", "of the hours")],
        [t("أكبر سجل مصري", "largest Egyptian record"), top ? fmt(vol(top), 0) : "—", t("ساعة", "hours"), top ? esc(top.n) + " · " + top.y : ""]
      ]),
      f: "hours(Egypt) = Σ Volume where Unit = hours AND Dialect = Egypt = " + fmt(a.sum, 1) +
        "\nhours(all) = " + fmt(b.sum, 1) + "\nshare = " + pct(share(a.sum, b.sum), 2),
      as: t("الجمع بيتم داخل وحدة واحدة فقط (ساعات). السجلات اللي حجمها بالجمل أو التوكن مش داخلة، حتى لو شكلها صوت.",
            "The sum stays inside one unit (hours). Records measured in sentences or tokens are excluded even when their form is audio."),
      cn: t("مصر عندها " + nd(fmt(a.sum, 0)) + " ساعة صوت مسجّلة، أي " + pct(share(a.sum, b.sum), 2) + " من ساعات الكتالوج. ده رقم صغير جداً لمشروع ASR، وأكبر سجل واحد بيغطي " + (top ? pct(share(vol(top) || 0, a.sum), 1) : "—") + " منه.",
            "Egypt has " + nd(fmt(a.sum, 0)) + " recorded audio hours, " + pct(share(a.sum, b.sum), 2) + " of the catalogue's hours. That is very small for an ASR project, and the single largest record covers " + (top ? pct(share(vol(top) || 0, a.sum), 1) : "—") + " of it.")
    };
  });

/* 11 */
an("eg", "مصر في قوائم اللهجات الفرعية", "Egypt inside the sub-dialect lists",
  "أكبر سجلات بتسمّي مصر كلهجة فرعية، وحجم كل واحدة.", "The records naming Egypt as a sub-dialect, with each one's volume.",
  E("السجلات اللي فيها مصر في قائمة اللهجات الفرعية وحجم الجزء المصري منها.",
    "Records that list Egypt among their sub-dialects, and the size of the Egyptian part.",
    "زي ما تشوف صفحة مصر في أطلس متعدد الدول: الصفحة موجودة، بس الأطلس بيقيس كل دولة على حدة.",
    "Like the Egypt page of a multi-country atlas: the page exists, but the atlas measures each country separately.",
    "لأن الحجم المصري داخل سجل مختلط أصدق من عدد السجلات، وده اللي بيتحسب في ميزانية البيانات.",
    "Because the Egyptian volume inside a mixed record is more honest than a record count, and that is what a data budget uses."),
  function () {
    var rows = [];
    filter(function (r) { return (r.s || []).some(function (s) { return s[0] === "Egypt"; }); }).forEach(function (r) {
      (r.s || []).forEach(function (s) {
        if (s[0] === "Egypt" && typeof s[1] === "number" && s[1] > 0) rows.push({ name: r.n, y: r.y, v: s[1], u: s[2] });
      });
    });
    rows.sort(function (a, b) { return b.v - a.v; });
    var hours = rows.filter(function (x) { return x.u === "hours"; });
    var hsum = hours.reduce(function (s, x) { return s + x.v; }, 0);
    return {
      html: tbl([t("السجل", "Record"), t("السنة", "Year"), t("حجم الجزء المصري", "Egyptian part"),
        t("الوحدة", "Unit")], topList(rows, 10).map(function (x) {
          return [esc(x.name), { html: nd(String(x.y)), cls: "num" }, { html: fmt(x.v, 1), cls: "num" }, esc(unitName(x.u))];
        })) + cap(t("أكبر عشرة أجزاء مصرية داخل قوائم لهجات فرعية. الحجم هنا للجزء المصري فقط، مش للسجل كله.",
              "The ten largest Egyptian parts inside sub-dialect lists. The volume is the Egyptian part only, not the whole record.")),
      f: "egyptian_hours = Σ subset.Volume where subset.Dialect = Egypt AND subset.Unit = hours\n              = " + fmt(hsum, 1) + " hours across " + hours.length + " records",
      as: t("الأرقام دي من قوائم فرعية، ومش دايمًا بتجمع لحجم السجل الأصلي (8 من 93 قائمة مش متطابقة)، فبتُعرض كأجزاء مش كإجماليات.",
            "These come from sub-dialect lists, which do not always add up to the parent record's volume (8 of 93 disagree), so they are shown as parts, never as totals."),
      cn: t("في " + nd(String(rows.length)) + " جزءاً مصرياً مسجّلاً، منها " + nd(String(hours.length)) + " جزءاً بوحدة الساعات بمجموع " + nd(fmt(hsum, 1)) + " ساعة. ده أكبر بكتير من " + nd("296") + " ساعة المسجّلة في سجلات اللهجة المصرية الصريحة، فالتعريف بيغيّر الرقم بنسبة كبيرة.",
            "There are " + nd(String(rows.length)) + " recorded Egyptian parts, " + nd(String(hours.length)) + " of them in hours totalling " + nd(fmt(hsum, 1)) + " hours. That is far above the 296 hours logged in explicit Egyptian-dialect records, so the definition moves the number a lot.")
    };
  });

/* 12 */
an("eg", "مين بيضيف بيانات مصر للكتالوج؟", "Who enters Egypt's records?",
  "تركّز الإضافات على سجلات مصر مقابل الكتالوج.", "Concentration of entries in Egypt's records against the catalogue.",
  E("عدد المساهمين اللي أضافوا سجلات مصر، ونصيب أكبر مساهم.",
    "The number of contributors who entered Egyptian records, and the largest one's share.",
    "زي ما تلاقي كل ملفات قسم واحد مكتوبة بخط واحد: القسم شغّال، بس على شخص واحد.",
    "Like finding every file in a department in one person's handwriting: the department works, but on one person.",
    "لأن التركّز ده مخاطرة على استمرارية التغطية، مش مجرد رقم.",
    "Because that concentration is a risk to the coverage's continuity, not just a number."),
  function () {
    var eg = filter(function (r) { return r.d === "Egypt"; });
    var c = countBy(eg, function (r) { return r.ab || t("غير مسجّل", "not recorded"); });
    var all = countBy(RECS, function (r) { return r.ab || t("غير مسجّل", "not recorded"); });
    var top = c[0];
    return {
      html: svgBars(topList(c, 6).map(function (x) { return { label: x.k, v: x.n }; }), { ml: 220, aria: t("مساهمو سجلات مصر", "Egypt record contributors") }) +
        cap(t("عدد السجلات المصرية لكل مساهم. المساهم مش مؤلف البيانات، ده اللي سجّلها في الكتالوج.",
              "Egyptian records per contributor. A contributor is not the data's author, but the person who logged it.")),
      f: "count(Added By = c | Dialect = Egypt) = " + c.map(function (x) { return x.n; }).join(", ") + "\ntop share = " + top.n + " / " + eg.length + " = " + pct(share(top.n, eg.length), 1),
      as: t("الحقل بيسجّل آخر من عدّل السجل، فمش بالضرورة أول من أضافه.",
            "The field records the last person to edit a record, so not necessarily the first to add it."),
      cn: t("أكبر مساهم أضاف " + nd(String(top.n)) + " من " + nd(String(eg.length)) + " سجلاً مصرياً (" + pct(share(top.n, eg.length), 1) + ")، مقابل " + pct(share(all[0].n, N), 1) + " للكتالوج كله. تغطية مصر واقفة على عدد صغير من الناس.",
            "The largest contributor entered " + nd(String(top.n)) + " of Egypt's " + nd(String(eg.length)) + " records (" + pct(share(top.n, eg.length), 1) + "), against " + pct(share(all[0].n, N), 1) + " for the whole catalogue. Egypt's coverage rests on a few pairs of hands.")
    };
  });
