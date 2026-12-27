/* Part 5 of 6 (c): section «اللغة واللهجة والكتابة» / Language, dialect, script. */
sec("lang", "اللغة واللهجة والكتابة", "Language, dialect, script");

/* 19 */
an("lang", "عربي فقط ولا متعدد اللغات؟", "Arabic only or multilingual?",
  "توزيع حقل اللغة ونصيب كل نوع.", "The Language field's split and each type's share.",
  E("نصيب السجلات اللي لغتها عربي فقط مقابل السجلات متعددة اللغات.",
    "The share of records whose language is Arabic only against multilingual records.",
    "زي ما تقرأ على علبة: «عصير برتقال» ولا «مشروب فواكه». الاتنين مفيدين، بس واحد أنقى.",
    "Like reading a carton: pure orange juice or mixed fruit drink. Both useful, one purer.",
    "لأن النموذج اللي بيتبنى على بيانات «عربي فقط» بيحتاج مجهود أقل بكتير من اللي بيتبنى على مختلط.",
    "Because a model built on Arabic-only data needs far less work than one built on mixed data."),
  function () {
    var ar = filter(function (r) { return r.l === 0; }), ml = filter(function (r) { return r.l === 1; });
    return {
      html: splitBar([{ label: t("عربي", "Arabic"), v: ar.length, color: COLORS[0] }, { label: t("متعدد اللغات", "multilingual"), v: ml.length, color: COLORS[1] }]) +
        figs([
          [t("عربي فقط", "Arabic only"), fmt(ar.length, 0), t("سجل", "records"), pct(share(ar.length, N), 1), "F20"],
          [t("متعدد اللغات", "multilingual"), fmt(ml.length, 0), t("سجل", "records"), pct(share(ml.length, N), 1)],
          [t("النسبة", "ratio"), fmt(ar.length / ml.length, 2) + " : 1", "", t("عربي : متعدد", "Arabic : multilingual")]
        ]),
      f: "arabic_only = " + ar.length + ", multilingual = " + ml.length + "\nshare(arabic) = " + ar.length + " / " + N + " = " + pct(share(ar.length, N), 1),
      as: t("«متعدد اللغات» مش معناه إن العربية نص البيانات؛ الكتالوج مش بيقول نسبة العربية جوه السجل المختلط.",
            "Multilingual does not mean Arabic is half the data; the catalogue does not state Arabic's share inside a mixed record."),
      cn: t("" + pct(share(ar.length, N), 1) + " من السجلات عربي فقط و" + pct(share(ml.length, N), 1) + " متعدد اللغات. ثلث الكتالوج تقريباً محتاج فلترة لغوية قبل الاستخدام.",
            pct(share(ar.length, N), 1) + " of records are Arabic only and " + pct(share(ml.length, N), 1) + " multilingual. About a third of the catalogue needs language filtering before use.")
    };
  });

/* 20 */
an("lang", "الفصحى والمختلط والدول", "Standard, mixed and countries",
  "توزيع قيم حقل اللهجة الثمانية والعشرين.", "The distribution of the Dialect field's values.",
  E("كم سجلاً في كل قيمة من قيم حقل اللهجة، مجمّعة في أربع عائلات.",
    "How many records sit in each Dialect value, grouped into four families.",
    "زي ما تصنّف لهجات بلد: فصحى مكتوبة، لهجة محلية، خليط، وإقليم كامل.",
    "Like sorting a country's speech: written standard, local dialect, mixture, and a whole region.",
    "لأن العائلات الأربع مش قابلة للمقارنة مع بعض؛ كل واحدة بتتحسب بطريقة مختلفة.",
    "Because the four families are not comparable with each other; each is counted differently."),
  function () {
    var c = countBy(RECS, function (r) { return r.d; });
    var msa = pick(c, "Modern Standard Arabic"), mix = pick(c, "mixed"), cls = pick(c, "Classical Arabic");
    var countries = 0, regions = 0;
    c.forEach(function (x) {
      if (COUNTRIES.indexOf(x.k) >= 0) countries += x.n;
      else if (REGIONS.indexOf(x.k) >= 0) regions += x.n;
    });
    return {
      html: figs([
        [t("فصحى معاصرة", "modern standard"), fmt(msa, 0), t("سجل", "records"), pct(share(msa, N), 1), "F21"],
        [t("مختلط", "mixed"), fmt(mix, 0), t("سجل", "records"), pct(share(mix, N), 1)],
        [t("دولة عربية", "an Arabic country"), fmt(countries, 0), t("سجل", "records"), pct(share(countries, N), 1)],
        [t("إقليم أو فصحى تراثية", "region or classical"), fmt(regions + cls, 0), t("سجل", "records"), pct(share(regions + cls, N), 1)]
      ]) + cap(t("المجموع " + nd(String(N)) + " سجلاً: " + msa + " فصحى معاصرة + " + mix + " مختلط + " + countries + " لدولة + " + regions + " لإقليم + " + cls + " لفصحى تراثية.",
              "Total " + nd(String(N)) + ": " + msa + " modern standard + " + mix + " mixed + " + countries + " for a country + " + regions + " for a region + " + cls + " classical.")),
      f: "families: MSA = " + msa + ", mixed = " + mix + ", countries = " + countries + ", regions = " + regions + ", classical = " + cls + "\nsum = " + (msa + mix + countries + regions + cls),
      as: t("السجل بياخد قيمة لهجة واحدة، فالعائلات بتتجمع للعدد الكلي بالضبط، وده اللي بيخلي التقسيم قابلاً للفحص.",
            "Each record takes one dialect value, so the families add to exactly the total, which is what makes the split checkable."),
      cn: t("أكبر عائلة هي الفصحى المعاصرة (" + pct(share(msa, N), 1) + ")، وبعدها المختلط (" + pct(share(mix, N), 1) + ")، والدول مجتمعة " + pct(share(countries, N), 1) + ". أقل من ثلث الكتالوج منسوب لدولة واحدة.",
            "The largest family is modern standard (" + pct(share(msa, N), 1) + "), then mixed (" + pct(share(mix, N), 1) + "), and all countries together " + pct(share(countries, N), 1) + ". Under a third of the catalogue belongs to a single country.")
    };
  });

/* 21 */
an("lang", "تغطية الدول: مين موجود ومين غايب", "Country coverage: present and absent",
  "عدد الدول العربية اللي لها سجلات، والدول الصفرية بالاسم.", "How many Arabic countries have records, and the zero ones by name.",
  E("عدد الدول من قائمة الدول العربية الثلاثة والعشرين اللي لها سجل واحد على الأقل في حقل اللهجة.",
    "How many of the twenty-three Arabic countries in the list have at least one record in the Dialect field.",
    "زي خريطة تغطية شبكة موبايل: المناطق الفاضية بتتكلم بصوت أعلى من المليانة.",
    "Like a mobile coverage map: the empty areas say more than the covered ones.",
    "لأن الدول الصفرية بتحدد حدود الكتالوج بصراحة، واللي بيبني عليها مشروع بيفترض تغطية مش موجودة.",
    "Because the zero countries state the catalogue's edge plainly, and anyone building on it otherwise assumes coverage that is not there."),
  function () {
    var c = countBy(RECS, function (r) { return r.d; });
    var have = [], zero = [];
    COUNTRIES.forEach(function (k) { (pick(c, k) > 0 ? have : zero).push(k); });
    return {
      html: figs([
        [t("دول لها سجلات", "countries with records"), fmt(have.length, 0), t("دولة", "countries"), t("من " + COUNTRIES.length, "of " + COUNTRIES.length), "F22"],
        [t("دول بصفر", "countries at zero"), fmt(zero.length, 0), t("دولة", "countries"), "", "F23"],
        [t("أكبر دولة", "largest country"), esc(dialectName(have.slice().sort(function (a, b) { return pick(c, b) - pick(c, a); })[0])), "", fmt(pick(c, have.slice().sort(function (a, b) { return pick(c, b) - pick(c, a); })[0]), 0) + " " + t("سجل", "records")]
      ]) + note(t("الدول اللي مفيهاش ولا سجل واحد: ", "Countries with no record at all: ") + esc(zero.map(dialectName).join(" · ")) +
        ". " + t("دي مش أصفار قياس، دي فراغات: الكتالوج مش بيسجّل صفراً، بيسجّل غياب.", "These are not measured zeros but gaps: the catalogue does not record a zero, it records an absence.")),
      f: "countries_with_records = count(k in COUNTRIES where count(Dialect = k) > 0) = " + have.length + "\nzero = " + COUNTRIES.length + " − " + have.length + " = " + zero.length,
      as: t("قائمة الدول دي من قيم حقل اللهجة الرسمية في مخطط الكتالوج، مش من قائمة سياسية.",
            "The country list comes from the catalogue's own schema values, not from a political list."),
      cn: t("" + nd(String(have.length)) + " دولة من " + nd(String(COUNTRIES.length)) + " لها سجلات، و" + nd(String(zero.length)) + " بصفر صريح. التغطية مش عربية بالكامل، وهي مبنية على ما سجّله المتطوعون.",
            nd(String(have.length)) + " of " + nd(String(COUNTRIES.length)) + " countries have records and " + nd(String(zero.length)) + " sit at zero. The coverage is not pan-Arab, and it reflects what volunteers logged.")
    };
  });

/* 22 */
an("lang", "اللهجات الإقليمية: مش دولة", "Regional dialects: not a country",
  "السجلات المنسوبة لإقليم بدل دولة.", "Records assigned to a region instead of a country.",
  E("عدد السجلات اللي لهجتها إقليم (الشام، الخليج، شمال أفريقيا) بدل دولة محددة.",
    "The number of records whose dialect is a region (Levant, Gulf, North Africa) rather than one country.",
    "زي ما تقول «أكل شرقي» بدل «أكل لبناني»: صحيح، بس مش هتقدر تحسبه للبنان.",
    "Like saying “Middle Eastern food” instead of “Lebanese food”: true, but it cannot be counted as Lebanese.",
    "لأن تحويل الإقليم لدولة هو أشهر طريقة لتضخيم أرقام أي بلد في هذا الكتالوج.",
    "Because turning a region into a country is the commonest way to inflate any country's numbers in this catalogue."),
  function () {
    var c = countBy(RECS, function (r) { return r.d; });
    var rows = REGIONS.map(function (k) {
      return [esc(dialectName(k)), { html: fmt(pick(c, k), 0), cls: "num" }];
    });
    var tot = REGIONS.reduce(function (s, k) { return s + pick(c, k); }, 0);
    return {
      html: tbl([t("الإقليم", "Region"), t("سجلات", "Records")], rows) +
        cap(t("السجلات دي مش منسوبة لدولة، ومش بتدخل في أي رقم قطري في البرنامج.",
              "These records belong to no country and enter no country figure anywhere in this app.")),
      f: "region_records = " + REGIONS.map(function (k) { return pick(c, k); }).join(" + ") + " = " + tot + "\nshare = " + pct(share(tot, N), 1),
      as: t("الإقليم مش مجموع دول: سجل لهجته «الشام» ممكن يكون من سوريا أو لبنان أو فلسطين أو الأردن، والكتالوج مش بيقول.",
            "A region is not the sum of countries: a Levant record could be Syrian, Lebanese, Palestinian or Jordanian, and the catalogue does not say."),
      cn: t("" + nd(String(tot)) + " سجلاً إقليمياً (" + pct(share(tot, N), 1) + "). لو وُزّعت على دول لكانت أرقام الدول كبرت من غير دليل، وده اللي بنمنعه هنا.",
            nd(String(tot)) + " regional records (" + pct(share(tot, N), 1) + "). Spreading them over countries would inflate national counts without evidence, which is what this app refuses to do.")
    };
  });

/* 23 */
an("lang", "نظام الكتابة: عربي ولا لاتيني؟", "Writing system: Arabic or Latin script?",
  "توزيع حقل الكتابة والسجلات اللاتينية.", "The Script field's split and the Latin-script records.",
  E("عدد السجلات بكل نظام كتابة، وأي لهجة بترتبط بالحروف اللاتينية.",
    "The number of records per writing system, and which dialects pair with Latin script.",
    "زي ما تلاقي رسالة مكتوبة بحروف إنجليزي لكن كلامها عربي (Arabizi): المقروء مختلف عن المكتوب.",
    "Like a message typed in Latin letters but written in Arabic (Arabizi): what you read differs from what is written.",
    "لأن النص اللاتيني محتاج خطوة تحويل قبل أي نموذج عربي، والكتالوج مش بيقول دايمًا إزاي.",
    "Because Latin-script text needs a conversion step before any Arabic model, and the catalogue does not always say how."),
  function () {
    var c = countBy(RECS, function (r) { return r.sc; });
    var lat = filter(function (r) { return r.sc !== "Arab"; });
    var latD = countBy(lat, function (r) { return r.d; }).slice(0, 5);
    return {
      html: figs([
        [t("عربي", "Arabic script"), fmt(pick(c, "Arab"), 0), t("سجل", "records"), pct(share(pick(c, "Arab"), N), 1), "F24"],
        [t("عربي ولاتيني", "Arabic and Latin"), fmt(pick(c, "Arab-Latin"), 0), t("سجل", "records"), pct(share(pick(c, "Arab-Latin"), N), 1)],
        [t("لاتيني", "Latin only"), fmt(pick(c, "Latin"), 0), t("سجل", "records"), pct(share(pick(c, "Latin"), N), 1)],
        [t("إجمالي غير العربي", "non-Arabic total"), fmt(lat.length, 0), t("سجل", "records"), pct(share(lat.length, N), 1)]
      ]) + cap(t("أكثر اللهجات في السجلات غير العربية: " + esc(latD.map(function (x) { return dialectName(x.k) + " (" + x.n + ")"; }).join(" · ")),
              "Top dialects among non-Arabic-script records: " + esc(latD.map(function (x) { return dialectName(x.k) + " (" + x.n + ")"; }).join(" · ")))),
      f: "non_arabic_script = " + lat.length + "\nshare = " + lat.length + " / " + N + " = " + pct(share(lat.length, N), 1),
      as: t("«عربي ولاتيني» معناه السجل فيه النصين، فبيتحسب مرة واحدة هنا ومش بيتضاعف.",
            "“Arabic and Latin” means the record carries both, so it is counted once here and never doubled."),
      cn: t("" + nd(String(lat.length)) + " سجلاً (" + pct(share(lat.length, N), 1) + ") فيه حروف لاتينية، و" + nd(String(pick(c, "Latin"))) + " منها لاتيني بالكامل. الجزء ده محتاج معالجة خاصة قبل أي نموذج عربي.",
            nd(String(lat.length)) + " records (" + pct(share(lat.length, N), 1) + ") carry Latin letters, " + nd(String(pick(c, "Latin"))) + " of them entirely. That slice needs special handling before any Arabic model.")
    };
  });

/* 24 */
an("lang", "بيانات جاهزة التقطيع ولا نص خام؟", "Pre-segmented data or raw text?",
  "نصيب السجلات المقطّعة صرفياً.", "The share of morphologically pre-segmented records.",
  E("عدد السجلات اللي حقل التقطيع فيها «نعم».",
    "The number of records whose Tokenized field is yes.",
    "زي خضار مقطّع جاهز مقابل خضار سليم: المقطّع بيوفر وقت، والسليم بيسمح بتقطيع مختلف.",
    "Like pre-cut vegetables against whole ones: the cut ones save time, the whole ones allow a different cut.",
    "لأن التقطيع قرار لغوي، والقرار الجاهز مش بالضرورة مناسب لمشروعك.",
    "Because segmentation is a linguistic decision, and a ready-made one may not fit your project."),
  function () {
    var tok = filter(function (r) { return r.tz; });
    return {
      html: figs([
        [t("مقطّع", "tokenized"), fmt(tok.length, 0), t("سجل", "records"), pct(share(tok.length, N), 1), "F25"],
        [t("نص خام", "raw text"), fmt(N - tok.length, 0), t("سجل", "records"), pct(share(N - tok.length, N), 1)]
      ]),
      f: "tokenized = " + tok.length + " / " + N + " = " + pct(share(tok.length, N), 1),
      as: t("الحقل بولياني (نعم/لا) وبيسأل عن التقطيع الصرفي تحديداً، مش عن تقسيم لكلمات.",
            "The field is boolean and asks about morphological segmentation specifically, not word splitting."),
      cn: t("" + pct(share(tok.length, N), 1) + " فقط مقطّع مسبقاً. أغلب الكتالوج نص خام، وده في الحقيقة ميزة: بيسمح بمعالجة موحّدة.",
            "Only " + pct(share(tok.length, N), 1) + " is pre-segmented. Most of the catalogue is raw text, which is in practice an advantage: it allows uniform processing.")
    };
  });

/* 25 */
an("lang", "متعدد اللغات بيزيد ولا بيقل؟", "Is multilingual data rising or falling?",
  "نصيب متعدد اللغات في فترتين.", "The multilingual share across two periods.",
  E("نسبة السجلات متعددة اللغات في 2001–2015 مقابل 2016–2025.",
    "The share of multilingual records in 2001-2015 against 2016-2025.",
    "زي ما تلاقي منيو مطعم بقى فيه أطباق أجنبية أكتر مع السنين.",
    "Like a restaurant menu gaining more foreign dishes over the years.",
    "لأن زيادة المختلط بتعني إن الكتالوج بقى عن «العربية وسط لغات» مش عن العربية وحدها.",
    "Because a rising mixed share means the catalogue became about Arabic among languages, not Arabic alone."),
  function () {
    function sh(a, b) {
      var rs = filter(function (r) { return r.y >= a && r.y <= b; });
      var ml = rs.filter(function (r) { return r.l === 1; }).length;
      return { ml: ml, n: rs.length, p: share(ml, rs.length) };
    }
    var p1 = sh(2001, 2015), p2 = sh(2016, 2025);
    return {
      html: figs([
        [t("2001–2015", "2001–2015"), pct(p1.p, 1), "", nd(String(p1.ml)) + " / " + nd(String(p1.n)), "F26"],
        [t("2016–2025", "2016–2025"), pct(p2.p, 1), "", nd(String(p2.ml)) + " / " + nd(String(p2.n))],
        [t("التغير", "change"), sgn(p2.p - p1.p, 1), t("نقطة مئوية", "percentage points"), ""]
      ]),
      f: "share_ml(2001–2015) = " + p1.ml + " / " + p1.n + " = " + pct(p1.p, 1) + "\nshare_ml(2016–2025) = " + p2.ml + " / " + p2.n + " = " + pct(p2.p, 1),
      as: t("النسبتين من نفس الحقل، والفترتين كاملتين ومتقسمتين عند 2015/2016.",
            "Both shares come from the same field, and both periods are complete and split at 2015/2016."),
      cn: t("نصيب متعدد اللغات اتغير من " + pct(p1.p, 1) + " لـ " + pct(p2.p, 1) + " (" + sgn(p2.p - p1.p, 1) + " نقطة). البيانات العربية الخالصة بقت أقلية واضحة في العقد الأخير.",
            "The multilingual share moved from " + pct(p1.p, 1) + " to " + pct(p2.p, 1) + " (" + sgn(p2.p - p1.p, 1) + " points). Pure Arabic data is now a clear minority in the last decade.")
    };
  });
