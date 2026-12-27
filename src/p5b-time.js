/* Part 5 of 6 (b): section «الزمن» / Time. */
sec("time", "الزمن", "Time");

/* 13 */
an("time", "الكتالوج بينمو ولا واقف؟", "Is the catalogue growing or flat?",
  "مقارنة متوسط الإضافات في فترتين كاملتين.", "Average additions in two complete periods.",
  E("متوسط عدد السجلات المنشورة سنوياً في 2015–2019 مقابل 2021–2025، والزيادة بينهما.",
    "The average records published per year in 2015-2019 against 2021-2025, and the change between them.",
    "زي ما تقارن متوسط مبيعاتك في سنتين مختلفتين: المقارنة على متوسط، مش على سنة واحدة شاذة.",
    "Like comparing your average sales across two periods: on averages, not on one odd year.",
    "لأن سنة واحدة بتضلل، وفترتين كاملتين بيقولوا الاتجاه.",
    "Because one year misleads, and two complete periods show the direction."),
  function () {
    var ym = yearsOf(RECS);
    function avg(a, b) { var s = 0; for (var y = a; y <= b; y++) s += ym[y] || 0; return s / (b - a + 1); }
    var a = avg(2015, 2019), b = avg(2021, 2025);
    return {
      html: figs([
        [t("متوسط 2015–2019", "2015–2019 average"), fmt(a, 1), t("سجل/سنة", "records/year"), "", "F13"],
        [t("متوسط 2021–2025", "2021–2025 average"), fmt(b, 1), t("سجل/سنة", "records/year"), "", "F14"],
        [t("الزيادة", "change"), sgn(b - a, 1), t("سجل/سنة", "records/year"), pct(share(b - a, a), 1)],
        [t("المضاعف", "multiple"), fmt(b / a, 2) + "×", "", t("مرة", "times")]
      ]),
      f: "avg(2015–2019) = (26+49+39+56+59) / 5 = " + fmt(a, 1) + "\navg(2021–2025) = (86+76+80+141+203) / 5 = " + fmt(b, 1) + "\nchange = " + fmt(b, 1) + " − " + fmt(a, 1) + " = " + fmt(b - a, 1),
      as: t("الفترتين كاملتين ومفصولتين بسنة 2020، وسنة اللقطة 2026 مستبعدة لأنها جزئية.",
            "Both periods are complete and separated by 2020, and the partial snapshot year 2026 is excluded."),
      cn: t("الإضافات السنوية اتضاعفت " + fmt(b / a, 2) + " مرة بين الفترتين: من " + fmt(a, 1) + " لـ " + fmt(b, 1) + " سجلاً في السنة. النمو حقيقي وواضح، ومش نتيجة سنة واحدة.",
            "Yearly additions multiplied " + fmt(b / a, 2) + " times between the periods: from " + fmt(a, 1) + " to " + fmt(b, 1) + " records a year. The growth is real and clear, and not the product of a single year.")
    };
  });

/* 14 */
an("time", "نصف الكتالوج اتعمل في كام سنة؟", "How many years hold half the catalogue?",
  "نصيب آخر خمس سنوات كاملة من إجمالي السجلات.", "The last five complete years' share of all records.",
  E("مجموع سجلات آخر خمس سنوات كاملة كنسبة من الكتالوج.",
    "The sum of the last five complete years' records as a share of the catalogue.",
    "زي ما تلاقي نص صورك في الموبايل من آخر سنتين: الأغلبية حديثة، والأرشيف القديم رفيع.",
    "Like finding half your phone's photos come from the last two years: the bulk is recent, the old archive is thin.",
    "لأنه بيقول إذا كان الكتالوج أرشيف تاريخي ولا صورة للحاضر.",
    "Because it says whether the catalogue is a historical archive or a picture of the present."),
  function () {
    var cy = completeYears(), last5 = cy.slice(-5);
    var ym = yearsOf(RECS);
    var s = 0; last5.forEach(function (y) { s += ym[y] || 0; });
    return {
      html: figs([
        [t("آخر 5 سنوات كاملة", "last 5 complete years"), nd(last5[0]) + "–" + nd(String(last5[4])), "", "", "F15"],
        [t("سجلاتها", "their records"), fmt(s, 0), t("سجل", "records")],
        [t("نصيبها", "their share"), pct(share(s, N), 1), "", t("من الكتالوج", "of the catalogue")],
        [t("السجلات الأقدم", "earlier records"), fmt(N - s, 0), t("سجل", "records")]
      ]),
      f: "share = Σ count(y) for y in " + last5.join(", ") + " = " + s + "\n      " + s + " / " + N + " = " + pct(share(s, N), 1),
      as: t("السنوات الخمس كاملة (بدون سنة اللقطة)، ومجموعها من نفس عدّ السجلات المستخدم في كل الشاشات.",
            "The five years are complete (the snapshot year is excluded) and their sum comes from the same record count used everywhere in the app."),
      cn: t("" + pct(share(s, N), 1) + " من الكتالوج اتعمل في آخر خمس سنوات. الكتالوج مش أرشيف تاريخي، ده سجل لحاضر سريع الحركة، وأي تحليل على بيانات قديمة بس هيوصف واقع مش موجود.",
            pct(share(s, N), 1) + " of the catalogue was created in the last five years. The catalogue is not a historical archive but a record of a fast-moving present, and any analysis on old records alone will describe a world that no longer exists.")
    };
  });

/* 15 */
an("time", "أقدم الطبقات: قبل 2011", "The oldest layer: before 2011",
  "السجلات القديمة وشكلها ونصيبها.", "The old records, their form and their share.",
  E("عدد السجلات المنشورة قبل 2011 وتوزيعها على الأشكال.",
    "The number of records published before 2011 and their split by form.",
    "زي الطبقة الجيولوجية السفلى: أقل عدد، وأثقل وزن تاريخي.",
    "Like the lowest geological layer: fewest items, heaviest historical weight.",
    "لأن البيانات القديمة هي اللي بتخلي المقارنة الزمنية ممكنة، وقلتها بتحدد أفق أي تحليل اتجاه.",
    "Because old data is what makes a time comparison possible, and its scarcity sets the horizon of any trend analysis."),
  function () {
    var old = filter(function (r) { return r.y <= 2010; });
    var c = countBy(old, function (r) { return r.f; });
    var hrs = sumUnit(old, "hours");
    return {
      html: figs([
        [t("سجلات حتى 2010", "records to 2010"), fmt(old.length, 0), t("سجل", "records"), "", "F16"],
        [t("نصيبها", "their share"), pct(share(old.length, N), 1), "", t("من الكتالوج", "of the catalogue")],
        [t("منها نص", "of which text"), fmt(pick(c, "text"), 0), t("سجل", "records")],
        [t("ساعات صوت قديمة", "old audio hours"), fmt(hrs.sum, 0), t("ساعة", "hours"), nd(String(hrs.n)) + " " + t("سجلاً", "records")]
      ]),
      f: "count(Year ≤ 2010) = " + old.length + "\nshare = " + old.length + " / " + N + " = " + pct(share(old.length, N), 1),
      as: t("الحد 2010 اختيار تحليلي (لا حد في المصدر)؛ الغرض فصل الطبقة القديمة عن موجة 2016 وما بعدها.",
            "The 2010 cut is an analytical choice, not a source boundary; its purpose is to separate the old layer from the 2016 wave onwards."),
      cn: t("الطبقة القديمة " + nd(String(old.length)) + " سجلاً فقط (" + pct(share(old.length, N), 1) + ")، أغلبها نص (" + nd(String(pick(c, "text"))) + ")، وفيها " + nd(fmt(hrs.sum, 0)) + " ساعة صوت. أي مقارنة «قبل وبعد» بتقارن " + nd(String(old.length)) + " سجلاً بأكثر من ألف.",
            "The old layer is only " + nd(String(old.length)) + " records (" + pct(share(old.length, N), 1) + "), mostly text (" + nd(String(pick(c, "text"))) + "), holding " + nd(fmt(hrs.sum, 0)) + " audio hours. Any before-and-after comparison sets " + nd(String(old.length)) + " records against more than a thousand.")
    };
  });

/* 16 */
an("time", "سنة القفزة: 2020", "The jump year: 2020",
  "التغير حول 2020 وأثره على المنحنى.", "The change around 2020 and its effect on the curve.",
  E("الفرق بين 2019 و2020 وبين 2020 و2021.",
    "The step from 2019 to 2020 and from 2020 to 2021.",
    "زي ما تلاقي مبيعات شهر واحد قفزت وبعدها ثبتت: القفزة حدث، والثبات هو الوضع الجديد.",
    "Like a month whose sales jumped and then held: the jump was an event, the new level is the state.",
    "لأن القفزة بتفسّر ليه كل التحليلات اللاحقة لازم تفصل قبل 2020 وبعدها.",
    "Because the jump explains why every later analysis must separate before 2020 from after."),
  function () {
    var ym = yearsOf(RECS);
    var a = ym[2019] || 0, b = ym[2020] || 0, c = ym[2021] || 0;
    return {
      html: figs([
        [t("2019", "2019"), fmt(a, 0), t("سجل", "records")],
        [t("2020", "2020"), fmt(b, 0), t("سجل", "records"), sgn(b - a, 0) + " " + t("عن 2019", "on 2019"), "F17"],
        [t("2021", "2021"), fmt(c, 0), t("سجل", "records"), sgn(c - b, 0) + " " + t("عن 2020", "on 2020")],
        [t("مضاعف 2020", "2020 multiple"), fmt(b / a, 2) + "×", "", t("من 2019", "of 2019")]
      ]),
      f: "2020 / 2019 = " + b + " / " + a + " = " + fmt(b / a, 2) + "×\n2021 / 2020 = " + c + " / " + b + " = " + fmt(c / b, 2) + "×",
      as: t("نسبة سنة لسنة تتأثر بأي سجل متأخر التسجيل، فالرقم بيوصف الكتالوج مش الإنتاج العالمي.",
            "A year-on-year ratio is sensitive to late-logged records, so the figure describes the catalogue, not world output."),
      cn: t("2020 قفزت " + fmt(b / a, 2) + " مرة عن 2019، وبعدها الاستوى الجديد ثبت (" + nd(String(c)) + " في 2021). القفزة والثبات مع بعض معناهم تحوّل في نوع البيانات المسجّلة، مش سنة شاذة.",
            "2020 jumped " + fmt(b / a, 2) + " times over 2019, and the new level then held (" + nd(String(c)) + " in 2021). The jump and the plateau together mean a shift in what gets logged, not one odd year.")
    };
  });

/* 17 */
an("time", "أي سنة فيها أكبر عدد مهام لكل سجل؟", "Which years carry the most tasks per record?",
  "متوسط عدد المهام لكل سجل في كل فترة.", "Average tasks per record in each period.",
  E("متوسط عدد المهام المعلنة لكل سجل، مقسوماً على فترات.",
    "The average number of declared tasks per record, split by period.",
    "زي ما تلاقي وصفة طبية فيها دواء واحد سنة 2010 وعشرة أدوية سنة 2025: الحالة بقت أعقد.",
    "Like a prescription listing one drug in 2010 and ten in 2025: the case got more complex.",
    "لأن تعدد المهام بيقول إن البيانات بقت متعددة الاستخدام، وده بيغيّر طريقة تقييمها.",
    "Because multiple tasks mean the data became multi-purpose, which changes how you evaluate it."),
  function () {
    var ym = yearsOf(RECS);
    function avgTasks(a, b) {
      var rs = filter(function (r) { return r.y >= a && r.y <= b; });
      var s = 0; rs.forEach(function (r) { s += (r.tk || []).length; });
      return { v: rs.length ? s / rs.length : null, n: rs.length };
    }
    var p1 = avgTasks(2001, 2015), p2 = avgTasks(2016, 2025);
    return {
      html: figs([
        [t("2001–2015", "2001–2015"), fmt(p1.v, 2), t("مهمة/سجل", "tasks/record"), nd(String(p1.n)) + " " + t("سجلاً", "records"), "F18"],
        [t("2016–2025", "2016–2025"), fmt(p2.v, 2), t("مهمة/سجل", "tasks/record"), nd(String(p2.n)) + " " + t("سجلاً", "records")],
        [t("الفرق", "difference"), sgn(p2.v - p1.v, 2), t("مهمة/سجل", "tasks/record"), pct(share(p2.v - p1.v, p1.v), 1)]
      ]),
      f: "avg_tasks(2001–2015) = Σ tasks / " + p1.n + " = " + fmt(p1.v, 2) + "\navg_tasks(2016–2025) = Σ tasks / " + p2.n + " = " + fmt(p2.v, 2),
      as: t("المتوسط بيتأثر بالسجل الواحد اللي فيه 20 مهمة؛ التحليل التالي بيعرض الوسيط لنفس السبب.",
            "The mean is pulled by the single record carrying 20 tasks; the next analysis shows the median for that reason."),
      cn: t("متوسط المهام لكل سجل زاد من " + fmt(p1.v, 2) + " لـ " + fmt(p2.v, 2) + ". السجلات الجديدة بتخدم أكثر من غرض، وده بيخلي التقييم بمهمة واحدة مضلل.",
            "The mean tasks per record rose from " + fmt(p1.v, 2) + " to " + fmt(p2.v, 2) + ". Newer records serve more than one purpose, which makes single-task evaluation misleading.")
    };
  });

/* 18 */
an("time", "الوسيط بدل المتوسط: سنة النشر", "The median instead of the mean: publication year",
  "سنة الوسيط للكتالوج ولمصر، ومقارنتها بالمتوسط.", "The median year for the catalogue and for Egypt, against the mean.",
  E("وسيط ومتوسط سنة النشر للكتالوج كله ولسجلات مصر.",
    "The median and mean publication year for the whole catalogue and for Egyptian records.",
    "زي ما تسأل عن عمر الحاضرين في قاعة: المتوسط بيتأثر بواحد عجوز، الوسيط بيقول النص فين.",
    "Like asking the age of people in a room: the mean is pulled by one old man, the median says where the middle sits.",
    "لأن سنة الوسيط هي اللي بتوصف «عمر» البيانات بصدق، والمتوسط بيتشوه بالسجلات القديمة القليلة.",
    "Because the median year honestly describes the data's age, while the mean is distorted by a few old records."),
  function () {
    var all = yrsOf(RECS), eg = yrsOf(filter(function (r) { return r.d === "Egypt"; }));
    return {
      html: figs([
        [t("وسيط سنة الكتالوج", "catalogue median year"), fy(median(all)), "", "", "F19"],
        [t("متوسط سنة الكتالوج", "catalogue mean year"), fmt(mean(all), 1), "", ""],
        [t("وسيط سنة مصر", "Egypt median year"), fy(median(eg)), "", ""],
        [t("متوسط سنة مصر", "Egypt mean year"), fmt(mean(eg), 1), "", ""]
      ]),
      f: "median(Year) over " + N + " records = " + median(all) + "\nmean(Year) = " + fmt(mean(all), 1) + "\nmedian(Year | Egypt) = " + median(eg) + " over " + eg.length,
      as: t("الوسيط هو القيمة اللي نصف السجلات قبلها ونصفها بعدها؛ مفيش أي وزن لسجل واحد.",
            "The median is the value with half the records before and half after; no single record carries extra weight."),
      cn: t("وسيط الكتالوج " + nd(String(median(all))) + " ومتوسطه " + nd(fmt(mean(all), 1)) + ": الفرق بيوريك إن السجلات القديمة قليلة لكنها بتسحب المتوسط لتحت. وسيط مصر " + nd(String(median(eg))) + " أقدم قليلاً.",
            "The catalogue's median is " + nd(String(median(all))) + " and its mean " + nd(fmt(mean(all), 1)) + ": the gap shows the old records are few but drag the mean down. Egypt's median is " + nd(String(median(eg))) + ", slightly older.")
    };
  });
