/* Part 5 of 6 (f): section «الترخيص والوصول» / Licence and access. */
sec("lic", "الترخيص والوصول", "Licence and access");

/* 40 */
an("lic", "أشهر التراخيص", "The most common licences",
  "أكبر عشرة تراخيص ونصيب «غير معروف».", "The ten largest licences and the “unknown” share.",
  E("عدد السجلات لكل ترخيص، ونصيب الترخيص غير المعروف من الكتالوج.",
    "The number of records per licence, and the unknown licence's share of the catalogue.",
    "زي ما تلاقي ثلث الملفات في أرشيف بدون ورقة حقوق: الملف موجود، والاستخدام قرار مش واضح.",
    "Like a third of an archive with no rights sheet: the file exists, and using it is an unclear decision.",
    "لأن «غير معروف» أكبر ترخيص منفرد في الكتالوج، وده مش تفصيلة هامشية.",
    "Because “unknown” is the single largest licence in the catalogue, which is no marginal detail."),
  function () {
    var c = countBy(RECS, function (r) { return r.li; });
    var unk = pick(c, "unknown"), custom = pick(c, "custom");
    return {
      html: svgBars(c.slice(0, 10).map(function (x) { return { label: x.k, v: x.n, color: x.k === "unknown" ? COLORS[5] : COLORS[0] }; }), { ml: 220, aria: t("التراخيص", "licences") }) +
        figs([
          [t("«غير معروف»", "unknown"), fmt(unk, 0), t("سجل", "records"), pct(share(unk, N), 1), "F38"],
          [t("«مخصص»", "custom"), fmt(custom, 0), t("سجل", "records"), pct(share(custom, N), 1)],
          [t("تراخيص مختلفة", "distinct licences"), fmt(c.length, 0), t("ترخيص", "licences"), ""]
        ]),
      f: "unknown = " + unk + " / " + N + " = " + pct(share(unk, N), 1) + "\ncustom = " + custom + ", distinct = " + c.length,
      as: t("النص المنقول من حقل الترخيص زي ما هو، بما فيه «غير معروف» و«مخصص»، من غير أي تفسير قانوني.",
            "The text is copied from the licence field as it stands, including unknown and custom, without legal interpretation."),
      cn: t("«غير معروف» هو أكبر ترخيص منفرد (" + nd(String(unk)) + " سجلاً، " + pct(share(unk, N), 1) + ")، وبعده اتفاقية LDC وCC BY 4.0. أي مشروع تجاري لازم يستبعد الثلث ده أو يتواصل مع أصحاب البيانات.",
            "“Unknown” is the single largest licence (" + nd(String(unk)) + " records, " + pct(share(unk, N), 1) + "), followed by the LDC agreement and CC BY 4.0. A commercial project must exclude that third or contact the data owners.")
    };
  });

/* 41 */
an("lic", "ينفع تجاري؟ أربع مجموعات", "Usable commercially? Four groups",
  "تجميع التراخيص في أربع مجموعات وإجابة الاستخدام التجاري.", "Licences grouped four ways with the commercial answer.",
  E("نصيب كل مجموعة من الكتالوج: يسمح تجارياً، غير تجاري، غير معروف، مخصص.",
    "Each group's share of the catalogue: commercial allowed, non-commercial, unknown, custom.",
    "زي لوحة على باب محل: مفتوح، للعاملين فقط، ولا لافتة. اللي مفيش على بابه لافتة مش مفتوح.",
    "Like shop-door signs: open, staff only, or no sign. No sign does not mean open.",
    "لأن ده الرقم اللي بيتقرر بيه شكل المشروع قبل ما يبدأ.",
    "Because this is the figure that decides the project's shape before it starts."),
  function () {
    var gs = ["ok", "nc", "unknown", "custom"];
    var vals = gs.map(function (g) { return { g: g, v: groupCount(g) }; });
    return {
      html: splitBar(vals.map(function (x, i) { return { label: groupLabel(x.g), v: x.v, color: COLORS[i] }; })) +
        tbl([t("المجموعة", "Group"), t("سجلات", "Records"), t("النسبة", "Share")],
          vals.map(function (x) { return [esc(groupLabel(x.g)), { html: fmt(x.v, 0), cls: "num" }, { html: pct(share(x.v, N), 1), cls: "num" }]; })),
      f: "ok = " + groupCount("ok") + ", nc = " + groupCount("nc") + ", unknown = " + groupCount("unknown") + ", custom = " + groupCount("custom") + "\nsum = " + (groupCount("ok") + groupCount("nc") + groupCount("unknown") + groupCount("custom")),
      as: t("التجميع على نص الترخيص، و«يسمح تجارياً» معناه إن الترخيص لا يمنع الاستخدام التجاري، ومش معناه إن الشروط الأخرى (نسبة، مشاركة بالمثل) ساقطة.",
            "Grouping follows the licence text; “commercial allowed” means the licence does not bar commercial use, not that its other terms (attribution, share-alike) fall away."),
      cn: t("" + nd(String(groupCount("ok"))) + " سجلاً (" + pct(share(groupCount("ok"), N), 1) + ") ترخيصه لا يمنع التجاري، و" + nd(String(groupCount("nc"))) + " (" + pct(share(groupCount("nc"), N), 1) + ") غير تجاري، والباقي غير معروف أو مخصص.",
            nd(String(groupCount("ok"))) + " records (" + pct(share(groupCount("ok"), N), 1) + ") do not bar commercial use, " + nd(String(groupCount("nc"))) + " (" + pct(share(groupCount("nc"), N), 1) + ") are non-commercial, and the rest are unknown or custom.")
    };
  });

/* 42 */
an("lic", "الوصول: مجاني ولا بفلوس؟", "Access: free or paid?",
  "توزيع حقل الوصول.", "The Access field's split.",
  E("عدد السجلات في كل نوع وصول ونصيبه.", "The number of records per access type and its share.",
    "زي تذاكر مترو: مجانية، بطلب، وبفلوس. التلاتة توصلك، وواحد بس مجاني.",
    "Like metro tickets: free, on request, paid. All three get you there, one is free.",
    "لأن «مجاني» هو اللي بيحدد إذا كان المشروع يبدأ النهاردة ولا بعد ميزانية.",
    "Because “free” decides whether the project starts today or after a budget."),
  function () {
    var c = countBy(RECS, function (r) { return r.ac; });
    var free = pick(c, "Free");
    return {
      html: splitBar(c.map(function (x, i) { return { label: accessName(x.k), v: x.n, color: COLORS[i % COLORS.length] }; })) +
        tbl([t("الوصول", "Access"), t("سجلات", "Records"), t("النسبة", "Share")],
          c.map(function (x) { return [esc(accessName(x.k)), { html: fmt(x.n, 0), cls: "num" }, { html: pct(share(x.n, N), 1), cls: "num" }]; })),
      f: "free = " + free + " / " + N + " = " + pct(share(free, N), 1),
      as: t("«مجاني» بيفصل عن الترخيص: سجل مجاني بترخيص غير تجاري هو مجاني الوصول وممنوع تجارياً في نفس الوقت.",
            "Free is separate from licence: a free record under a non-commercial licence is free to access and barred from commercial use at once."),
      cn: t("" + pct(share(free, N), 1) + " من الكتالوج مجاني الوصول، و" + nd(String(pick(c, "With-Fee"))) + " بمقابل و" + nd(String(pick(c, "Upon-Request"))) + " بطلب. الوصول مش هو العقبة، الترخيص هو العقبة.",
            pct(share(free, N), 1) + " of the catalogue is free to access, " + nd(String(pick(c, "With-Fee"))) + " is paid and " + nd(String(pick(c, "Upon-Request"))) + " on request. Access is not the obstacle; the licence is.")
    };
  });

/* 43 */
an("lic", "اتفاقيات LDC وELRA", "The LDC and ELRA agreements",
  "السجلات المرتبطة بعضوية أو دفع.", "Records tied to a membership or a payment.",
  E("عدد السجلات باتفاقية LDC أو ترخيص ELRA غير التجاري، ونصيبها من سجلات «بمقابل مالي».",
    "The number of records under the LDC agreement or the ELRA non-commercial licence, and their share of paid records.",
    "زي اشتراك نادي: العضوية بتفتح المكتبة، ومن غيرها مفيش دخول حتى لو الدفع متاح.",
    "Like a club membership: it opens the library, and without it there is no entry even if you can pay.",
    "لأن الرقم ده بيقول إن جزءاً كبيراً من البيانات المصرية مقفول بعضوية مش بس بسعر.",
    "Because this figure says a large part of Egypt's data is locked behind a membership, not merely a price."),
  function () {
    var ldc = filter(function (r) { return r.li === "LDC User Agreement"; });
    var elra = filter(function (r) { return r.li === "Non Commercial Use - ELRA END USER"; });
    var paid = filter(function (r) { return r.ac === "With-Fee"; });
    var both = filter(function (r) { return r.ac === "With-Fee" && (r.li === "LDC User Agreement" || r.li === "Non Commercial Use - ELRA END USER"); });
    return {
      html: figs([
        [t("اتفاقية LDC", "LDC agreement"), fmt(ldc.length, 0), t("سجل", "records"), pct(share(ldc.length, N), 1), "F39"],
        [t("ترخيص ELRA", "ELRA licence"), fmt(elra.length, 0), t("سجل", "records"), pct(share(elra.length, N), 1)],
        [t("بمقابل مالي", "paid access"), fmt(paid.length, 0), t("سجل", "records"), ""],
        [t("الاثنان معاً", "paid and LDC/ELRA"), fmt(both.length, 0), t("سجل", "records"), pct(share(both.length, paid.length), 1) + " " + t("من المدفوع", "of paid")]
      ]),
      f: "LDC = " + ldc.length + ", ELRA = " + elra.length + "\npaid AND (LDC or ELRA) = " + both.length + " of " + paid.length + " = " + pct(share(both.length, paid.length), 1),
      as: t("اتفاقية LDC مش سعر واحد: شروطها بتتغير حسب عضوية المؤسسة، والكتالوج مش بيسجّل السعر.",
            "The LDC agreement is not one price: its terms follow the institution's membership, and the catalogue does not record the price."),
      cn: t("" + nd(String(ldc.length)) + " سجلاً باتفاقية LDC و" + nd(String(elra.length)) + " بترخيص ELRA، و" + pct(share(both.length, paid.length), 1) + " من السجلات المدفوعة هي بالضبط دي. فالدفع والعضوية نفس العقبة.",
            nd(String(ldc.length)) + " records sit under the LDC agreement and " + nd(String(elra.length)) + " under ELRA, and " + pct(share(both.length, paid.length), 1) + " of paid records are exactly these. Payment and membership are the same obstacle.")
    };
  });

/* 44 */
an("lic", "الاستخدام التجاري بدون دفع", "Commercial use without paying",
  "السجلات اللي مجانية الوصول وترخيصها لا يمنع التجاري.", "Records that are free to access with a licence that does not bar commercial use.",
  E("تقاطع «مجاني» مع «يسمح تجارياً» كنسبة من الكتالوج.",
    "The overlap of free access with commercial-allowed licences as a share of the catalogue.",
    "زي ما تدور على منتج مجاني ومسموح تبيعه: الاتنين مع بعض هو اللي نادر.",
    "Like looking for a free product you may resell: both together is the rare case.",
    "لأن ده الرقم الوحيد اللي مشروع تجاري يقدر يبدأ منه النهاردة بلا مفاوضات.",
    "Because this is the only figure a commercial project can start from today with no negotiation."),
  function () {
    var usable = filter(function (r) { return r.ac === "Free" && licGroup(r.li) === "ok"; });
    var free = filter(function (r) { return r.ac === "Free"; });
    var ok = filter(function (r) { return licGroup(r.li) === "ok"; });
    return {
      html: figs([
        [t("مجاني + يسمح تجارياً", "free and commercial-allowed"), fmt(usable.length, 0), t("سجل", "records"), pct(share(usable.length, N), 1), "F40"],
        [t("مجاني فقط", "free only"), fmt(free.length, 0), t("سجل", "records"), pct(share(free.length, N), 1)],
        [t("يسمح تجارياً فقط", "commercial-allowed only"), fmt(ok.length, 0), t("سجل", "records"), pct(share(ok.length, N), 1)],
        [t("من المجاني", "of the free"), pct(share(usable.length, free.length), 1), "", ""]
      ]),
      f: "usable = count(Access = Free AND licence group = ok) = " + usable.length + "\nshare of free = " + usable.length + " / " + free.length + " = " + pct(share(usable.length, free.length), 1),
      as: t("«يسمح تجارياً» لا يعني بلا شروط: النسبة إلى المصدر (attribution) لازمة في كل تراخيص CC، والمشاركة بالمثل لازمة في CC BY-SA.",
            "“Commercial allowed” is not unconditional: attribution is required in every CC licence, and share-alike in CC BY-SA."),
      cn: t("" + nd(String(usable.length)) + " سجلاً (" + pct(share(usable.length, N), 1) + " من الكتالوج) مجاني الوصول وترخيصه لا يمنع التجاري. ده المخزون الحقيقي لأي منتج تجاري عربي.",
            nd(String(usable.length)) + " records (" + pct(share(usable.length, N), 1) + " of the catalogue) are free to access with a commercial-allowed licence. That is the real stock for any commercial Arabic product.")
    };
  });

/* 45 */
an("lic", "الاستضافة: إزاي توصل للبيانات؟", "Hosting: how you reach the data",
  "توزيع الاستضافة ونصيب التحميل المباشر.", "The host split and the direct-download share.",
  E("عدد السجلات على كل موقع استضافة، ونصيب المواقع اللي بتحمّل مباشرة.",
    "The number of records per hosting site, and the share on sites that download directly.",
    "زي الفرق بين مخزن بباب مفتوح ومخزن بيحتاج تصريح دخول.",
    "Like the difference between a warehouse with an open door and one that needs a pass.",
    "لأن سجل على GitHub بيبدأ في دقيقة، وسجل على LDC بيبدأ بعد أسبوع مراسلات.",
    "Because a GitHub record starts in a minute, and an LDC record starts after a week of correspondence."),
  function () {
    var c = countBy(RECS, function (r) { return r.h; });
    var direct = filter(function (r) { return r.h === "GitHub" || r.h === "HuggingFace" || r.h === "GitLab"; });
    var gated = filter(function (r) { return r.h === "LDC" || r.h === "ELRA"; });
    return {
      html: svgBars(c.slice(0, 10).map(function (x) { return { label: hostName(x.k), v: x.n }; }), { ml: 180, aria: t("الاستضافة", "hosting") }) +
        figs([
          [t("تحميل مباشر", "direct download"), fmt(direct.length, 0), t("سجل", "records"), pct(share(direct.length, N), 1), "F41"],
          [t("بعضوية أو دفع", "membership or payment"), fmt(gated.length, 0), t("سجل", "records"), pct(share(gated.length, N), 1)],
          [t("مواقع مختلفة", "distinct hosts"), fmt(c.length, 0), t("موقع", "hosts"), ""]
        ]),
      f: "direct = GitHub + HuggingFace + GitLab = " + direct.length + " (" + pct(share(direct.length, N), 1) + ")\ngated = LDC + ELRA = " + gated.length + " (" + pct(share(gated.length, N), 1) + ")",
      as: t("التصنيف على اسم الموقع في الحقل، ومش بيتحقق من إن الرابط شغّال دلوقتي.",
            "The classification follows the host named in the field and does not check that the link works today."),
      cn: t("" + pct(share(direct.length, N), 1) + " على GitHub أو HuggingFace أو GitLab (تحميل مباشر)، و" + pct(share(gated.length, N), 1) + " على LDC أو ELRA. أغلب الكتالوج قابل للتحميل فوراً.",
            pct(share(direct.length, N), 1) + " sit on GitHub, HuggingFace or GitLab (direct download) and " + pct(share(gated.length, N), 1) + " on LDC or ELRA. Most of the catalogue downloads at once.")
    };
  });

/* 46 */
an("lic", "السجلات اللي لها رابط HuggingFace", "Records with a HuggingFace link",
  "نصيب السجلات اللي لها رابط HF جاهز.", "The share of records carrying a ready HuggingFace link.",
  E("عدد السجلات اللي فيها رابط HuggingFace، ونصيبها في السنوات الأخيرة.",
    "The number of records with a HuggingFace link and its share in recent years.",
    "زي ما تلاقي نسخة PDF جاهزة للتحميل ونسخة لازم تطبعها: نفس المحتوى، طريق أقصر.",
    "Like a PDF ready to download versus one you must print: same content, shorter route.",
    "لأن رابط HF معناه تحميل بسطر واحد، وده بيقلل تكلفة أي تجربة.",
    "Because an HF link means a one-line download, which lowers the cost of any experiment."),
  function () {
    var hf = filter(function (r) { return !!r.hf; });
    var recent = filter(function (r) { return r.y >= 2021 && r.y <= 2025; });
    var recentHF = recent.filter(function (r) { return !!r.hf; });
    return {
      html: figs([
        [t("لها رابط HF", "with an HF link"), fmt(hf.length, 0), t("سجل", "records"), pct(share(hf.length, N), 1), "F42"],
        [t("في 2021–2025", "in 2021–2025"), pct(share(recentHF.length, recent.length), 1), "", nd(String(recentHF.length)) + " / " + nd(String(recent.length))]
      ]),
      f: "hf = " + hf.length + " / " + N + " = " + pct(share(hf.length, N), 1) + "\nrecent = " + recentHF.length + " / " + recent.length + " = " + pct(share(recentHF.length, recent.length), 1),
      as: t("الحقل الرابط المفضل (HF لو موجود، وإلا الرابط العادي)، فالنسبة دي حد أدنى لأن بعض الروابط العادية بتوصل HF برضه.",
            "The field carries the preferred link (HF when present, otherwise the general link), so this share is a floor: some general links also point at HF."),
      cn: t("" + pct(share(hf.length, N), 1) + " من الكتالوج له رابط HF، والنسبة بتزيد لـ " + pct(share(recentHF.length, recent.length), 1) + " في آخر خمس سنوات. الاتجاه واضح: الكتالوج بيتحرك ناحية HF.",
            pct(share(hf.length, N), 1) + " of the catalogue has an HF link, rising to " + pct(share(recentHF.length, recent.length), 1) + " over the last five years. The direction is clear: the catalogue is moving to HF.")
    };
  });

/* 47 */
an("lic", "المخزون المصري القابل للاستخدام", "Egypt's usable stock",
  "سجلات مصر: مجانية وترخيصها لا يمنع التجاري.", "Egypt's records that are free with a commercial-allowed licence.",
  E("عدد سجلات مصر اللي مجانية الوصول وترخيصها لا يمنع التجاري، وكم سجل نصي منها.",
    "The number of Egyptian records that are free with a commercial-allowed licence, and how many are text.",
    "زي ما تفتح المخزن وتلاقي رف صغير فيه اللي ينفع تبيعه: هو ده اللي المشروع بيبدأ منه.",
    "Like opening the storeroom to find one small shelf of sellable stock: that is what the project starts from.",
    "لأن ده الرقم العملي، والباقي محتاج تفاوض أو استبعاد.",
    "Because this is the practical figure; the rest needs negotiation or exclusion."),
  function () {
    var eg = filter(function (r) { return r.d === "Egypt"; });
    var usable = eg.filter(function (r) { return r.ac === "Free" && licGroup(r.li) === "ok"; });
    var text = usable.filter(function (r) { return r.f === "text"; });
    var audio = usable.filter(function (r) { return r.f === "audio"; });
    return {
      html: figs([
        [t("سجلات مصر", "Egypt records"), fmt(eg.length, 0), t("سجل", "records"), ""],
        [t("مجاني + تجاري", "free and commercial"), fmt(usable.length, 0), t("سجل", "records"), pct(share(usable.length, eg.length), 1) + " " + t("من سجلات مصر", "of Egypt's records"), "F43"],
        [t("منها نص", "of which text"), fmt(text.length, 0), t("سجل", "records"), ""],
        [t("منها صوت", "of which audio"), fmt(audio.length, 0), t("سجل", "records"), ""]
      ]) + cap(t("أسماء السجلات: " + esc(usable.map(function (r) { return r.n; }).join(" · ")),
              "The records by name: " + esc(usable.map(function (r) { return r.n; }).join(" · ")))),
      f: "usable(EG) = count(Dialect = Egypt AND Access = Free AND licence group = ok) = " + usable.length + "\nshare = " + usable.length + " / " + eg.length + " = " + pct(share(usable.length, eg.length), 1),
      as: t("التعريف بحقل اللهجة = Egypt فقط؛ التعريف الأوسع بيضيف سجلات مختلطة لم تُفحص هنا.",
            "The definition is Dialect = Egypt only; the wider definition adds mixed records that are not examined here."),
      cn: t("" + nd(String(usable.length)) + " سجلاً مصرياً فقط (" + pct(share(usable.length, eg.length), 1) + " من سجلات مصر) ينفع لمشروع تجاري بلا دفع ولا تفاوض. ده المخزون الحقيقي، وهو صغير.",
            "Only " + nd(String(usable.length)) + " Egyptian records (" + pct(share(usable.length, eg.length), 1) + " of Egypt's records) suit a commercial project with no payment or negotiation. That is the real stock, and it is small.")
    };
  });
