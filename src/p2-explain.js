/* ============================================================================
   Part 2 of 6: plain explanations (شرح مبسط) for every screen, chart, table,
   control and catalogue field. Each entry: what it measures, an everyday
   analogy, where the numbers come from, why it matters. Arabic and English.
   ========================================================================== */
var EX = {
"screen:overview": {
  what: ["الشاشة دي بتعرض صورة سريعة للكتالوج: كام بيانات فيه، وكام واحدة منها عن مصر، وإيه شكل النشر سنة بسنة. الأرقام كلها محسوبة من لقطة واحدة مخزّنة جوه الملف.",
         "This screen gives a quick picture of the catalogue: how many datasets it holds, how many name Egypt, and what publication looks like year by year. Every number is computed from one snapshot stored inside this file."],
  ana: ["زي فهرس مكتبة: أول صفحة بتقول عدد الكتب والأقسام، مش محتوى كل كتاب. الفهرس بيساعدك تلاقي اللي محتاجه، لكنه مش الكتاب نفسه.",
        "Like a library's index volume: the first page states how many books and which sections, not the contents of each book. The index helps you find what you need; it is not the book."],
  where: ["من ملفات الكتالوج الرسمية (سجل JSON لكل بيانات) كما هي في مستودع مسادر على GitHub، لقطة بتاريخ محدد مكتوب في صفحة المصادر والمنهج.",
          "From the catalogue's own official files (one JSON record per dataset) as they stand in the Masader repository on GitHub, at the exact snapshot date stated on the sources and method screen."],
  why: ["لأن أول سؤال عند أي مشروع عربي هو «إيه الموجود فعلاً؟». الرقم الكلي والتوزيع السنوي بيقولوا لك إذا كان المجال بينمو ولا واقف.",
          "Because the first question in any Arabic project is “what actually exists?”. The total and the yearly distribution say whether the field is growing or standing still."]
},
"screen:series": {
  what: ["بتختار مقياس وتشوفه سنة بسنة: عدد البيانات المنشورة، أو التراكمي، أو نوع الشكل، أو اللغة، أو مصر. الفراغات بتفضل فراغات مش أصفار.",
         "Pick a measure and see it year by year: datasets published, the running total, the form of the data, the language, or Egypt. Gaps stay gaps, not zeros."],
  ana: ["زي سجل المواليد في بلد: كل سنة ليها رقم، والسنة اللي مفيش فيها تسجيل بتتكتب «ناقصة» مش صفر، لأن الصفر معناه اتولد ولا حد، وده كلام مختلف.",
        "Like a country's birth register: every year has a number, and a year with no registration is marked missing, not zero, because a zero would claim nobody was born, which is a different statement."],
  where: ["حقل السنة (Year) في كل سجل، وهو سنة نشر البيانات أو ورقتها كما سجّلها الكتالوج.",
          "The Year field of each record: the year the dataset or its paper was published, as the catalogue recorded it."],
  why: ["بيوريك إذا كان النمو حقيقي ولا نتيجة تراكم تسجيلات قديمة، وفين كانت السنوات الضعيفة.",
          "It shows whether growth is real or an artefact of old records being added late, and where the weak years were."]
},
"screen:compare": {
  what: ["بيحط مصر جنب الدول العربية التانية في نفس البُعد: اللهجة، الشكل، الوصول، الترخيص، الموضوع، أو المهمة. كل صف بيقول عدده وسنة الوسيط بتاعه.",
         "Places Egypt next to other Arabic countries on the same dimension: dialect, form, access, licence, domain or task. Every row states its count and the median publication year behind it."],
  ana: ["زي مقارنة فروع شركة: كل فرع بيتباع بنفس المنتج، فتقدر تقارن الأعداد. لكن لو كل فرع بيبيع حاجة مختلفة، المقارنة بتضلل — وده سبب إننا بنقارن بُعد واحد في المرة.",
        "Like comparing a company's branches selling the same product, so the counts are comparable. If each branch sold something different, the comparison would mislead, which is why one dimension is compared at a time."],
  where: ["حقل اللهجة (Dialect) هو الأساس؛ «مصر» تعني سجلاً حقل لهجته مصر بالحرف. السجلات اللي لهجتها «مختلط» مش بتُحسب لأي دولة.",
          "The Dialect field is the basis: “Egypt” means a record whose Dialect field says Egypt literally. Records marked “mixed” are never assigned to a country."],
  why: ["بيقول إذا كانت مصر متقدمة ولا متأخرة في نوع معيّن من البيانات، وده اللي بيوجه قرار «نعمل إيه بعد كده».",
          "It shows whether Egypt leads or lags in a particular kind of data, which is what tells you what to build next."]
},
"screen:simulate": {
  what: ["حساب بسيط لمستقبل الكتالوج: آخر عدد مقاس، ومعدل إضافة تختاره، والنتيجة معادلة ظاهرة. مش تنبؤ ومش رقم منشور.",
         "Simple arithmetic about the catalogue's future: the last measured count, an addition rate you choose, and the result as a visible formula. Not a forecast and not a published number."],
  ana: ["زي ما تحسب ميعاد وصولك لمحطة: سرعتك الحالية × المسافة الباقية. لو سرعتك اتغيرت، الميعاد بيتغير — والحساب بيقول لك كده صريح.",
        "Like working out when you reach the next station: current speed times remaining distance. If your speed changes the arrival changes, and the arithmetic says so plainly."],
  where: ["من عدّ السجلات في كل سنة نشر. سنة اللقطة جزئية، فبتُستبعد من حساب المعدل وبتتعلّم على الرسم.",
          "From counting records by publication year. The snapshot year is partial, so it is excluded from the rate and marked on the chart."],
  why: ["لأن «الكتالوج بينمو بسرعة» جملة مش قابلة للفحص. معادلة بمعدل معلن قابلة للفحص والتكذيب.",
          "Because “the catalogue is growing fast” cannot be checked. A formula with a stated rate can be checked and argued with."]
},
"screen:analyses": {
  what: ["كل تحليل بيحسب أرقامه من اللقطة المخزّنة، وبيعرض المعادلة بأرقامها الحقيقية، والافتراض، والخلاصة المكتوبة. مفيش استنتاج عن الأسباب.",
         "Every analysis computes its figures from the stored snapshot and shows the formula with its real numbers, the assumption, and a written conclusion. None of them infers causes."],
  ana: ["زي ورقة عمل في المدرسة: النتيجة لوحدها مش كفاية، لازم السطر اللي بيوري إزاي وصلتلها، وإلا الحد ما يقدرش يصحح.",
        "Like a school worksheet: the answer alone is not enough; the line showing how you got there is what lets anyone check it."],
  where: ["نفس اللقطة اللي جوه الملف. كل تحليل بيسمّي الحقل اللي بيقرأ منه، وده اللي بيخلي أي حد يعيد الحساب من المصدر الأصلي.",
          "The same snapshot stored in the file. Each analysis names the field it reads, which is what lets anyone recompute it from the original source."],
  why: ["عشان تقدر تاخد رقم وتدافع عنه في اجتماع. رقم من غير معادلة بيكسر ثقة أول حد يسأل «منين جبت ده؟».",
          "So you can take a number into a meeting and defend it. A number without a formula breaks the moment someone asks where it came from."]
},
"screen:sources": {
  what: ["مين نشر الكتالوج، إزاي اتسحبت اللقطة، إيه ترخيصها بالحرف، وإيه اللي المصدر مش بيقوله.",
         "Who published the catalogue, how the snapshot was taken, what its licence says word for word, and what the source does not tell you."],
  ana: ["زي استمارة دواء: المادة الفعالة، الجرعة، والتحذيرات. التحذيرات جزء من الدوا مش ملحق اختياري.",
        "Like a medicine leaflet: the active ingredient, the dose, and the warnings. The warnings are part of the medicine, not an optional appendix."],
  where: ["من صفحة المستودع وملف الترخيص وواجهة الموقع الرسمية، وكلها مذكورة بعناوينها وتواريخها.",
          "From the repository page, the licence file and the official site endpoint, each named with its address and date."],
  why: ["لأن السؤال «ينفع أستخدم البيانات دي في شغل تجاري؟» بيتقرر من الترخيص مش من نية الكتالوج. والفرق بين «مجاني» و«مسموح تجارياً» فرق فلوس.",
          "Because “may I use this commercially?” is settled by the licence, not by the catalogue's good intentions. The gap between “free” and “commercially allowed” is money."]
},

"chart:overview-years": {
  what: ["أعمدة بعدد البيانات المنشورة في كل سنة نشر من 2001 لسنة اللقطة.",
         "Columns counting datasets published in each publication year from 2001 to the snapshot year."],
  ana: ["زي رسم لنشاط محل: عدد الفواتير في كل شهر. الشهر الحالي ناقص لأننا في نصه، وده بيبان على العمود الفاتح.",
        "Like a shop's monthly invoice count. The current month is incomplete because we are inside it, which is why its column is drawn lighter."],
  why: ["بتشوف فوراً إذا كان النمو تدريجي ولا قفزة في سنتين، وقفزة في سنتين غالباً معناها موجة نماذج لغوية مش موجة بيانات جديدة.",
          "You see at once whether growth is gradual or a two-year jump, and a two-year jump usually means a wave of language models rather than a wave of new data."]
},
"chart:overview-egypt": {
  what: ["عدد البيانات اللي حقل لهجتها «مصر» في كل سنة نشر.",
         "The number of datasets whose Dialect field says Egypt in each publication year."],
  ana: ["زي ما تعدّ الكتب المصرية في مكتبة كبيرة: العدد صغير بالنسبة للمكتبة، لكنه بيوريك إذا كان النشر المصري بيزيد ولا بيثبت.",
        "Like counting Egyptian books in a large library: small against the whole, but it shows whether Egyptian publishing is rising or flat."],
  why: ["لأن الرقم الكلي بيخفي إن مصر ممكن تكون بتفقد مكانها حتى لو الكتالوج بيكبر.",
          "Because the total hides the case where Egypt loses ground even as the catalogue grows."]
},
"chart:series": {
  what: ["المقياس اللي اخترته مرسوم سنة بسنة. الخط بيقف عند السنة اللي مفيهاش رقم ويكمل بعدها، مش بيملأ الفراغ.",
         "The measure you chose, plotted year by year. The line stops at a year with no number and resumes after it; it does not fill the gap."],
  ana: ["زي خط تليفون بين مدينتين بيقطع في منطقة صحراوية: الخط بيرجع يكمل بعدها، ومحدش بيرسم خط مستقيم ويقول إنه كان شغال.",
        "Like a telephone line between two towns that breaks in a desert stretch: it resumes after, and nobody draws a straight line through and calls it continuous."],
  why: ["لأن الخط المستقيم بين رقمين بعيدين بيخلي القارئ يفتكر إن فيه قياس في النص. مفيش.",
          "Because a straight line between two distant numbers makes a reader assume there was a measurement in between. There was not."]
},
"chart:compare": {
  what: ["أعمدة بعدد البيانات في كل دولة أو إقليم على البُعد اللي اخترته.",
         "Bars counting datasets per country or region on the dimension you picked."],
  ana: ["زي سلم ترتيب: بيوضح الفرق في الحجم بسرعة، لكنه مش بيقول إذا كان الفرق مهم ولا لأ.",
        "Like a leaderboard: it shows the size difference quickly but says nothing about whether the difference matters."],
  why: ["لأن أول قرار في أي مشروع عربي هو «نبدأ من فين»، والترتيب بيجاوب على ده بسرعة.",
          "Because the first decision in any Arabic project is where to start, and the ranking answers that quickly."]
},
"chart:sim": {
  what: ["الخط المتصل عدد مقاس، والمتقطع حساب من المعدل اللي في الخانة، والخطوط الرفيعة حد أعلى وحد أدنى محسوبين من أقل وأعلى سنة في الأساس.",
         "The solid line is measured counts; the dashed line is arithmetic from the rate in the box; the thin lines are an upper and lower bound taken from the highest and lowest year in the basis."],
  ana: ["زي تقدير مدة رحلة بالسرعة الحالية: خط واضح، ومعاه هامش لو الطريق زحم أو فاضي.",
        "Like estimating a trip's duration at your current speed, with a margin for traffic or an empty road."],
  why: ["لأن رقم واحد للمستقبل بيدّي ثقة مش مستحقة. الهامش بيقولك حجم الشك.",
          "Because a single future number gives unearned confidence. The band tells you how much doubt there is."]
},

"ctl:metric": {
  what: ["بتختار المقياس اللي يترسم: عدد البيانات، التراكمي، الشكل، اللغة، أو مصر.",
         "Choose the measure to plot: dataset counts, the running total, the form, the language, or Egypt."],
  ana: ["زي اختيار عمود في جدول بيانات: نفس الجدول، زاوية نظر مختلفة.",
        "Like picking a column in a spreadsheet: same table, a different angle."],
  why: ["لأن السؤال «بينمو؟» جوابه مختلف لو بصّيت على العدد السنوي بدل التراكمي.",
          "Because “is it growing?” answers differently when you look at the yearly count instead of the running total."]
},
"ctl:fromyear": {
  what: ["أول سنة تظهر في الرسم والجدول.",
         "The first year shown in the chart and the table."],
  ana: ["زي تكبير جزء من خريطة: مش بتغيّر الخريطة، بس بتوريك التفاصيل.",
        "Like zooming into part of a map: the map does not change, you just see the detail."],
  why: ["لأن السنوات الأولى فيها أعداد صغيرة بتخلي نمو السنوات الأخيرة يبان مسطح.",
          "Because the early years hold small counts that flatten the recent growth visually."]
},
"ctl:dim": {
  what: ["البُعد اللي بتقارن بيه: اللهجة، الشكل، الوصول، الترخيص، الموضوع، أو المهمة.",
         "The dimension you compare on: dialect, form, access, licence, domain or task."],
  ana: ["زي ما تختار الزاوية اللي تصوّر بيها أوضة: نفس الأوضة، صور مختلفة.",
        "Like choosing the angle for photographing a room: the same room, different pictures."],
  why: ["لأن مقارنة بُعدين في وقت واحد بتخلي الجدول مش قابل للقراءة ومش قابل للفحص.",
          "Because comparing two dimensions at once makes the table unreadable and uncheckable."]
},
"ctl:simbasis": {
  what: ["السنوات اللي المعدل بيتحسب منها: آخر 3 أو آخر 5 سنوات كاملة.",
         "The years the rate is computed from: the last 3 or the last 5 complete years."],
  ana: ["زي ما تحسب متوسط مصروفك من آخر 3 شهور ولا آخر سنة: الفترة الطويلة أهدى، والقصيرة أسرع في التقاط التغيير.",
        "Like averaging your spending over 3 months or a year: the longer window is steadier, the shorter catches change faster."],
  why: ["لأن سنة واحدة شاذة بتغيّر المعدل كله، والفترة بتقولك إزاي اخترت.",
          "Because one odd year moves the whole rate, and the window says how you chose."]
},
"ctl:simhorizon": {
  what: ["السنة اللي الحساب بيقف عندها.",
         "The year the arithmetic stops at."],
  ana: ["زي ما تحدد ميعاد مراجعة: أبعد من كده والأرقام بتبقى تخمين.",
        "Like fixing a review date: beyond it the numbers become guesswork."],
  why: ["لأن كل سنة زيادة في الحساب بتضاعف الخطأ مش بتضيف معلومة.",
          "Because each extra year multiplies the error rather than adding information."]
},
"ctl:search": {
  what: ["بحث في عناوين التحليلات ووصفها وأرقامها.",
         "Searches the analyses' titles, descriptions and numbers."],
  ana: ["زي فهرس أبجدي في آخر كتاب.",
        "Like the alphabetical index at the back of a book."],
  why: ["لأن في عشرات التحليلات، والوصول السريع أهم من الترتيب الجميل.",
          "Because there are dozens of analyses, and finding one quickly matters more than a pretty order."]
},
"ctl:export": {
  what: ["بينزّل الأرقام المعروضة في جدول CSV يفتح في Excel، بنفس الأرقام اللي على الشاشة.",
         "Downloads the numbers shown as a CSV that opens in Excel, with the same numbers you see on screen."],
  ana: ["زي ما تصوّر صفحة من كتاب بدل ما تنقلها بخط إيدك: نفس المحتوى بلا أخطاء نقل.",
        "Like photocopying a page instead of copying it by hand: the same content without transcription errors."],
  why: ["لأن أي رقم هتستخدمه في شغل لازم يبقى قابل للنقل من غير إعادة كتابة.",
          "Because any number you take into work has to move without being retyped."]
},
"ctl:lang": {
  what: ["بتغيّر لغة الواجهة كلها بين العربية والإنجليزي، والاتجاه بيتقلب معاها.",
         "Switches the whole interface between Arabic and English, and the text direction flips with it."],
  ana: ["زي ريموت بيديك قناتين لنفس الفيلم: نفس المحتوى، لغة مختلفة.",
        "Like a remote with two audio tracks for the same film: same content, different language."],
  why: ["لأن الأرقام اللي هتتناقش بالإنجليزي في تقرير، ولازم تتقرأ بالعربي في اجتماع.",
          "Because the same numbers go into an English report and an Arabic meeting."]
},
"ctl:deflang": {
  what: ["اللغة اللي البرنامج بيفتح بيها في المرة الجاية.",
         "The language the app opens with next time."],
  ana: ["زي ما تظبط لغة لوحة عربيتك مرة واحدة، فتفضل هي الافتراضي.",
        "Like setting your car's dashboard language once so it stays the default."],
  why: ["لأن اللي بيشتغل بالعربي مش لازم يقلب اللغة كل مرة يفتح الملف.",
          "Because someone who works in Arabic should not switch language every time they open the file."]
},
"ctl:posbar": {
  what: ["شريط بيقول إنت في أي تحليل من الكام، وبينقلك للتحليل اللي قبله أو بعده.",
         "A bar that says which analysis you are on out of how many, and moves you to the previous or next one."],
  ana: ["زي فاصل الكتاب: بيعرفك مكانك وبيسهّل الرجوع.",
        "Like a bookmark: it tells you where you are and makes going back easy."],
  why: ["لأن التحليلات مرقّمة، والتنقل بينها أهم من التمرير الطويل.",
          "Because the analyses are numbered, and moving between them beats long scrolling."]
},

"table:coverage": {
  what: ["لكل سنة نشر: العدد، نسبته من الكتالوج، والتراكمي لغاية السنة دي، وكام سجل عن مصر.",
         "For each publication year: the count, its share of the catalogue, the running total up to that year, and how many records are about Egypt."],
  ana: ["زي كشف حساب: كل سطر فيه العملية والرصيد بعدها.",
        "Like a bank statement: each line has the transaction and the balance after it."],
  why: ["لأن النسبة والعدد بيقولوا حاجتين مختلفين: النمو ممكن يكون في العدد مش في النسبة.",
          "Because the count and the share say different things: growth in number can coexist with a flat share."]
},
"table:series": {
  what: ["نفس أرقام الرسم في جدول، سنة في كل سطر.",
         "The chart's numbers as a table, one year per row."],
  ana: ["زي ما تقرا الأرقام من الرسم بدقة بدل ما تخمّنها من طول العمود.",
        "Like reading the exact numbers instead of guessing them from a bar's height."],
  why: ["لأن الرسم بيوضح الشكل والجدول بيحفظ الرقم.",
          "Because the chart shows the shape and the table keeps the number."]
},
"table:compare": {
  what: ["العدد، النسبة، سنة الوسيط، وكام سجل منها ترخيصه غير تجاري، لكل دولة أو إقليم.",
         "The count, the share, the median publication year, and how many carry a non-commercial licence, per country or region."],
  ana: ["زي كشف درجات فيه أكتر من عمود: مش عشان حد أعلى في عدد معناه إنه أحسن في كل حاجة.",
        "Like a report card with several columns: being top on count does not mean being top on everything."],
  why: ["لأن عدد كبير بترخيص مقفول أقل فايدة من عدد أقل بترخيص مفتوح.",
          "Because a large count behind a closed licence is worth less than a smaller count that is open."]
},

"method:snapshot": {
  what: ["اللقطة هي نسخة ثابتة من الكتالوج في يوم محدد. كل الأرقام في البرنامج بتتحسب منها، مش من الموقع الحي.",
         "The snapshot is a frozen copy of the catalogue on a stated day. Every number here is computed from it, not from the live site."],
  ana: ["زي صورة فوتوغرافية ليوم في السوق: بتقدر تعدّ العربيات فيها، لكن السوق هيتغير بعد كده.",
        "Like a photograph of a market on one day: you can count the cars in it, but the market changes afterwards."],
  why: ["لأن رقم من غير تاريخ بيكبر ويصغر من غير ما حد يعرف، واللي بيقارن أرقام من تواريخ مختلفة بيقارن حاجات مختلفة.",
          "Because a number without a date drifts silently, and comparing figures from different dates compares different things."]
},
"method:egypt-definition": {
  what: ["«سجل عن مصر» معناه إن حقل اللهجة بيقول «مصر» بالحرف. وفيه تعريف أوسع: السجل بيسمّي مصر كلهجة فرعية جواه، أو مؤسسة مصرية كمزوّد أو انتماء.",
         "“A record about Egypt” means its Dialect field says Egypt literally. A wider definition adds records that name Egypt as a dialect subset, or an Egyptian institution as provider or affiliation."],
  ana: ["زي ما تسأل «مين من العيلة عايش في القاهرة؟»: اللي عنوانه القاهرة، ولا اللي بيزورها كمان؟ الاتنين صح، بس الأرقام مختلفة، فلازم تقول أي تعريف بتستخدم.",
        "Like asking who in the family lives in Cairo: those whose address says Cairo, or also those who visit? Both are right, but the numbers differ, so the definition has to be stated."],
  why: ["لأن رقم «مصر» ممكن يبقى 57 أو 127 حسب التعريف. لو الرقم من غير تعريفه، أي حد يقدر يقول إنه غلط — والاتنين صح.",
          "Because “Egypt” can be 57 or 127 depending on the definition. A number without its definition can be called wrong, and both would be right."]
},
"method:volume-gaps": {
  what: ["الحجم (Volume) بوحدة محددة: جمل، توكن، وثائق، ساعات، صور، فيديو. الأرقام صفر بتتعامل كفراغ مش كصفر.",
         "Volume always comes with a unit: sentences, tokens, documents, hours, images, videos. Published zeros are treated as gaps, not as zero."],
  ana: ["زي ما تقول «وزن الشحنة 0 كيلو»: ده مش شحنة خفيفة، ده شحنة مش متسجلة. الرقم مش قياس، هو خانة فاضية.",
        "Like a shipping label reading “0 kg”: that is not a light parcel, it is an unrecorded one. The number is not a measurement, it is an empty field."],
  why: ["لأن الصفر لو دخل الجمع هيقلل المتوسط ويخرّب أي حساب حجم. خمس سجلات بأصفار كفاية تغيّر نتيجة.",
          "Because a zero entering a sum drags the average down and spoils any volume figure. Five records with zeros are enough to move a result."]
},
"method:licences": {
  what: ["كل سجل بيعلن ترخيصه. البرنامج بيقسّمها لأربع مجموعات: يسمح تجارياً بشروط، غير تجاري، غير معروف، ومخصص.",
         "Every record states its licence. The app groups them four ways: commercial use allowed with conditions, non-commercial, unknown, and custom."],
  ana: ["زي لوحة على باب محل: «مفتوح»، «للعاملين فقط»، «مفيش لافتة». اللي مفيش على بابه لافتة مش معناه مفتوح — معناه مش عارف.",
        "Like signs on shop doors: open, staff only, or no sign at all. No sign does not mean open; it means unknown."],
  why: ["لأن الفرق بين «مجاني» و«مسموح تجارياً» هو الفرق بين مشروع بيمشي ومشروع بيتوقف بعد أول مراجعة قانونية.",
          "Because the difference between free and commercially allowed is the difference between a project that runs and one that stops at the first legal review."]
},
"method:partial-year": {
  what: ["سنة اللقطة (آخر سنة في الكتالوج) جزئية: فيها السجلات المسجّلة لغاية يوم اللقطة فقط.",
         "The snapshot year (the catalogue's last year) is partial: it holds only the records entered up to the snapshot day."],
  ana: ["زي ما تعدّ مبيعات السنة في شهر ديسمبر وتقول «السنة دي أقل من اللي فاتت» — إنت بتقارن 11 شهر بـ12.",
        "Like counting this year's sales in December and concluding the year is down: you are comparing eleven months with twelve."],
  why: ["لأن مقارنة سنة جزئية بسنة كاملة بتنتج «تراجع» وهمي كل مرة، وده أشهر غلط في أي تحليل زمني.",
          "Because comparing a partial year with a complete one produces a fake decline every time, the most common error in any time analysis."]
},
"method:repo-vs-api": {
  what: ["الكتالوج موجود في مكانين: ملفات المستودع على GitHub، وواجهة الموقع اللي الموقع بيقرأ منها. الاتنين مش دايمًا متطابقين.",
         "The catalogue exists in two places: the repository files on GitHub, and the endpoint the website reads from. They are not always identical."],
  ana: ["زي قائمة أسعار في المخزن وقائمة على الموقع: لازم تتطابق، ولو اختلفوا فده خبر مش تفصيلة.",
        "Like the price list in the stockroom and the one on the website: they should match, and a mismatch is news, not a detail."],
  why: ["لأن اللي بيعدّ من مكان واللي بيقارن من مكان تاني بيوصلوا لأرقام مختلفة ويحسبوا إن حد غلط.",
          "Because whoever counts from one place and compares from another gets different numbers and concludes someone erred."]
},
"method:subsets": {
  what: ["بعض السجلات بتفصّل اللهجات جواها: قائمة بلهجات فرعية وحجم كل واحدة. القائمة دي مش دايمًا بتجمع للرقم الكلي.",
         "Some records break their dialects down: a list of sub-dialects each with its own volume. That list does not always add up to the record's total."],
  ana: ["زي فاتورة فيها إجمالي وأصناف: لو الأصناف مجموعها مش قد الإجمالي، الفاتورة نفسها محتاجة مراجعة، ومتحسبش الإجمالي من الأصناف.",
        "Like an invoice with a total and item lines: if the lines do not add up to the total, the invoice needs checking, and you do not recompute the total from the lines."],
  why: ["لأن جمع الحجم من اللهجات الفرعية ممكن يضاعف الرقم لضعفه، وده يخلي «حجم البيانات المصرية» رقم مبالغ فيه.",
          "Because summing volumes from sub-dialects can multiply a figure several times, which inflates any “Egyptian data volume” claim."]
},
"method:dialect-counting": {
  what: ["حقل اللهجة بياخد قيمة واحدة لكل سجل: دولة، أو إقليم (الشام/الخليج/شمال أفريقيا)، أو فصحى، أو «مختلط».",
         "The Dialect field takes one value per record: a country, a region (Levant, Gulf, North Africa), standard Arabic, or mixed."],
  ana: ["زي ما تصنّف مطاعم: مطعم مصري، أو «شرقي» بشكل عام، أو «متنوع». المتنوع مش مصري ولا سعودي، ولو حسبته لمصر هتغلط.",
        "Like classifying restaurants as Egyptian, broadly Middle Eastern, or mixed. Mixed is neither Egyptian nor Saudi, and counting it as Egyptian would be wrong."],
  why: ["لأن جمع «مختلط» مع «مصر» بيخلي مصر تبدو أكبر من حجمها الحقيقي، وده بالظبط الغلط اللي بيتكرر في التقارير.",
          "Because adding mixed to Egypt makes Egypt look bigger than it is, which is exactly the error that repeats in reports."]
},
"method:indicator-year": {
  what: ["كل رقم في البرنامج جنبه اسم المؤشر (الحقل) وسنته: سنة اللقطة للعدّ، وسنة النشر للسلاسل.",
         "Every figure here carries its indicator (the field) and its year: the snapshot year for counts, the publication year for series."],
  ana: ["زي شهادة تحاليل: كل خانة جنبها اسم التحليل وتاريخ السحب. رقم من غير تاريخ مش تحليل، ده رقم.",
        "Like a lab report: every line carries the test's name and the draw date. A number without a date is not a test result, it is a number."],
  why: ["لأن اللي بيقارن رقم عدّ من 2024 برقم من 2026 بيكذب من غير ما يقصد.",
          "Because comparing a 2024 count with a 2026 one lies without meaning to."]
},

"field:Year": {
  what: ["سنة نشر البيانات أو ورقتها كما سجّلها الكتالوج، من 2001 لسنة اللقطة.",
         "The year the dataset or its paper was published, as the catalogue recorded it, from 2001 to the snapshot year."],
  ana: ["زي تاريخ إصدار على غلاف كتاب: بيقول امتى الكتاب طلع، مش امتى اتكتب.",
        "Like a publication date on a book's cover: when the book came out, not when it was written."],
  why: ["لأن كل تحليل زمني هنا واقف على الحقل ده، ولو غلط في سجل واحد فالخط بتاعه بيتحرك.",
        "Because every time analysis here rests on this field, and one wrong record moves its line."]
},
"field:Dialect": {
  what: ["اللهجة اللي البيانات مكتوبة بيها: دولة، أو إقليم، أو فصحى، أو مختلط.",
         "The dialect the data is written in: a country, a region, standard Arabic, or mixed."],
  ana: ["زي لهجة الممثل في فيلم: بتعرف من لهجته هو منين، حتى لو التصوير في مكان تاني.",
        "Like an actor's accent in a film: the accent tells you where they are from even if it was shot elsewhere."],
  why: ["لأنه الحقل الوحيد اللي بيقول «البيانات دي لمين»، وكل تحليلات مصر واقفة عليه.",
        "Because it is the only field that says whose data this is, and every Egypt figure here rests on it."]
},
"field:Form": {
  what: ["شكل البيانات: نص، صوت، صور، فيديو.",
         "The form of the data: text, audio, images, video."],
  ana: ["زي ما تقول إن التسجيل ده صوت مش ورقة: الشكل بيحدد الأدوات اللي تقدر تستخدمها.",
        "Like saying a recording is audio and not paper: the form decides which tools you can use."],
  why: ["لأن مشروع الصوت محتاج بيانات صوت، وعدد النصوص الكبير مش بيفيده.",
        "Because a speech project needs audio, and a large number of text records does not help it."]
},
"field:Volume": {
  what: ["حجم البيانات بوحدة معلنة (جمل، توكن، وثائق، ساعات، صور، فيديو).",
         "The size of the data in a declared unit (sentences, tokens, documents, hours, images, videos)."],
  ana: ["زي وزن الشحنة: مفيد للمقارنة لو نفس الوحدة، وبيضلل لو الوحدات مختلفة.",
        "Like a shipment's weight: useful to compare when the unit is the same, misleading when units differ."],
  why: ["لأن «مليون جملة» و«مليون توكن» رقمين مختلفين تماماً، وجمعهم مع بعض غلط صريح.",
        "Because a million sentences and a million tokens are entirely different quantities, and adding them is plainly wrong."]
},
"field:License": {
  what: ["الترخيص اللي السجل بيعلنه، زي CC BY 4.0 أو اتفاقية LDC أو «غير معروف».",
         "The licence the record declares, such as CC BY 4.0, the LDC agreement, or “unknown”."],
  ana: ["زي لافتة على باب محل: بتقول تقدر تدخل ولا لأ، ومن غير لافتة إنت مش عارف.",
        "Like a sign on a shop door: it says whether you may enter, and without a sign you do not know."],
  why: ["لأن الترخيص هو اللي بيحدد إذا كان ينفع تستخدم البيانات في شغل تجاري ولا لأ.",
        "Because the licence is what decides whether the data may be used commercially."]
},
"field:Access": {
  what: ["إزاي توصل للبيانات: مجاناً، بطلب، أو بمقابل مالي.",
         "How you get the data: free, on request, or for a fee."],
  ana: ["زي تذكرة مترو: فيه تذكرة مجانية، وتذكرة بطلب، وتذكرة بفلوس. الاتنين الأخيرين مش «متاح» بمعنى واحد.",
        "Like metro tickets: free, on request, and paid. The last two are not available in the same sense."],
  why: ["لأن «مجاني» مش معناه «مسموح تجارياً»، و«بمقابل» معناه ميزانية قبل ما تبدأ.",
        "Because free does not mean commercially allowed, and for-a-fee means a budget before you start."]
},
"field:Tasks": {
  what: ["المهام اللي البيانات بتتستخدم فيها: ترجمة آلية، تعرف على الكلام، تحليل مشاعر، وغيرها.",
         "The tasks the data is used for: machine translation, speech recognition, sentiment analysis and others."],
  ana: ["زي تصنيف كتب في مكتبة: نفس الكتاب ممكن يكون في قسمين، والمكتبة بتقول لك فين تلاقي اللي محتاجه.",
        "Like shelving books in a library: one book can sit in two sections, and the catalogue tells you where to find what you need."],
  why: ["لأنك بتدور على بيانات لمهمة، مش على بيانات بشكل عام.",
        "Because you are looking for data for a task, not data in general."]
},
"field:Domain": {
  what: ["الموضوع: صحة، أخبار، دين، أدب، وغيرها.",
         "The subject: health, news, religion, literature and others."],
  ana: ["زي أقسام جريدة: نفس الورق، لكن اللي بيدور على خبر رياضة مش هيلاقيه في صفحة الاقتصاد.",
        "Like newspaper sections: same paper, but someone after sport will not find it on the business page."],
  why: ["لأن بيانات طبية لمهمة صحية مش بديل عنها بيانات عامة.",
        "Because general data is no substitute for medical data in a health task."]
},
"field:Provider": {
  what: ["الجهة اللي نشرت البيانات: جامعة، شركة، أو «مؤسسات متعددة».",
         "The body that published the data: a university, a company, or “multiple institutions”."],
  ana: ["زي اسم الناشر على غلاف كتاب: بيقول مين المسؤول عن المحتوى.",
        "Like the publisher's name on a book's cover: it says who stands behind the content."],
  why: ["لأن «مؤسسات متعددة» مش جهة، ومش ينفع تُحسب كأنها جامعة واحدة.",
        "Because “multiple institutions” is not one body, and cannot be counted as if it were a single university."]
},
"field:Affiliations": {
  what: ["انتماءات مؤلفي الورقة المرتبطة بالبيانات، زي الجامعة اللي بيشتغلوا فيها.",
         "The affiliations of the paper's authors linked to the data, such as the university they work at."],
  ana: ["زي عنوان المرسل على ظرف: بيقول الجهة اللي المؤلف تابع لها، مش الجهة اللي نشرت البيانات بالضرورة.",
        "Like a return address on an envelope: the author's institution, which is not necessarily the data's publisher."],
  why: ["لأن ده الطريق التاني لكشف العمل المصري: بيانات ممكن تكون لهجتها فصحى لكن مؤلفها في جامعة مصرية.",
        "Because it is the second way to find Egyptian work: a dataset can be in standard Arabic while its author sits at an Egyptian university."]
},
"field:Host": {
  what: ["الموقع اللي البيانات مستضافة عليه: GitHub، HuggingFace، LDC، وغيرها.",
         "The site hosting the data: GitHub, HuggingFace, LDC and others."],
  ana: ["زي عنوان مخزن: بيقول فين الشحنة متخزنة، وده بيحدد إزاي توصلها.",
        "Like a warehouse address: where the goods sit, which decides how you reach them."],
  why: ["لأن GitHub وLDC مش نفس الحكاية: واحد تحميل مباشر والتاني عضوية أو دفع.",
        "Because GitHub and the LDC are not the same thing: one is a direct download, the other needs a membership or a payment."]
},
"field:Source": {
  what: ["مصدر المحتوى الأصلي: تواصل اجتماعي، أخبار، كتب، مكالمات، وغيرها.",
         "Where the content originally came from: social media, news, books, calls and others."],
  ana: ["زي مصدر المية المكتوب على زجاجة: من بئر ولا من شبكة، والفرق بيأثر على الثقة.",
        "Like the water source printed on a bottle: a well or the mains, and the difference affects trust."],
  why: ["لأن بيانات من مواقع التواصل فيها خصوصية ومخاطر مختلفة عن بيانات من كتب منتهية الحقوق.",
        "Because social-media data carries privacy and legal risk that out-of-copyright books do not."]
},
"field:Annotation": {
  what: ["إزاي البيانات اتوسمت: بشري، آلي، بنموذج لغوي، من الميتاداتا، أو بدون.",
         "How the data was labelled: by hand, by machine, by a language model, from metadata, or not at all."],
  ana: ["زي ما تسأل مين صحّح ورقة الامتحان: مدرس ولا برنامج. التصحيح الآلي مش غلط بالضرورة، بس لازم تعرف.",
        "Like asking who marked the exam paper: a teacher or a program. Machine marking is not wrong by itself, but you need to know."],
  why: ["لأن وسوم النموذج اللغوي بتحمل أخطاء النموذج نفسه، والوسوم البشرية بتحمل اختلاف البشر.",
        "Because model labels carry the model's own errors, and human labels carry human disagreement."]
},
"field:Script": {
  what: ["نظام الكتابة: عربي، لاتيني، أو الاتنين مع بعض.",
         "The writing system: Arabic script, Latin script, or both together."],
  ana: ["زي الفرق بين خط اليد والطباعة: نفس الكلام، شكل مختلف، وأدوات قراءة مختلفة.",
        "Like handwriting versus print: the same words, a different shape, different reading tools."],
  why: ["لأن نص مكتوب بحروف لاتينية (Arabizi) محتاج معالجة مختلفة قبل أي نموذج.",
        "Because Latin-script Arabic (Arabizi) needs different handling before any model sees it."]
},
"field:Tokenized": {
  what: ["هل البيانات مقسّمة صرفياً (توكنات) جاهزة، ولا نص خام.",
         "Whether the data is already segmented morphologically into tokens, or is raw text."],
  ana: ["زي خضار مقطّع في السوبر ماركت مقابل خضار سليم: المقطّع أسرع، والسليم تقدر تقطّعه زي ما تحب.",
        "Like pre-cut vegetables versus whole ones: the cut ones are faster, the whole ones let you cut your way."],
  why: ["لأن التقطيع المسبق بيوفر وقت، بس بيثبّت قرار تقسيم مش بالضرورة مناسب لمشروعك.",
        "Because pre-segmentation saves time but locks in a segmentation choice that may not suit your project."]
},
"field:Splits": {
  what: ["هل البيانات متقسمة تدريب/تحقق/اختبار جاهزة.",
         "Whether the data comes with ready training, validation and test splits."],
  ana: ["زي امتحان جاهز بتوزيع الدرجات: توفر وقت، بس بتلتزم بتوزيع حد تاني.",
        "Like a ready-made exam with a mark scheme: saves time but commits you to someone else's distribution."],
  why: ["لأن تقسيم جاهز بيخلي المقارنة مع نتائج الورقة الأصلية ممكنة، والتقسيم بنفسك بيمنعها.",
        "Because a ready split lets you compare with the original paper's numbers, while your own split does not."]
},
"field:Partial": {
  what: ["هل البيانات المنشورة جزء من البيانات الأصلية (عيّنة) ولا الكل.",
         "Whether the published data is a part (a sample) of the original data or all of it."],
  ana: ["زي عيّنة مجانية من عطر: بتعرف الرايحة، بس مش هتعطرك شهر.",
        "Like a free perfume sample: you learn the smell but it will not last a month."],
  why: ["لأن عيّنة صغيرة بتخلي نتائج التدريب مضللة، والرقم في الكتالوج ممكن يكون رقم العيّنة مش الأصل.",
        "Because a small sample misleads training, and the catalogue's volume may be the sample's, not the original's."]
},
"field:AddedBy": {
  what: ["مين أضاف السجل للكتالوج. ده مش مؤلف البيانات، ده اللي سجّلها.",
         "Who entered the record into the catalogue. Not the data's author, the person who logged it."],
  ana: ["زي أمين المكتبة اللي سجّل الكتاب في الفهرس: هو مش اللي كتب الكتاب.",
        "Like the librarian who logged a book in the index: not the person who wrote the book."],
  why: ["لأن تركّز الإضافات في يد واحدة معناه إن الكتالوج بيعتمد على مجهود فردي، وده مخاطرة على استمراريته.",
        "Because concentration of entries in one pair of hands means the catalogue rests on one person's effort, a risk to its continuity."]
}
};

function explainHtml(e) {
  if (!e) return "";
  return '<details class="explain"><summary>' + t("شرح مبسط", "Plain explanation") + '</summary><div class="ex-body">' +
    '<p><span class="ex-l">' + t("ما الذي يقيسه", "What it measures") + "</span>" + t(e.what[0], e.what[1]) + "</p>" +
    '<p><span class="ex-l">' + t("مثال من الحياة", "An everyday analogy") + "</span>" + t(e.ana[0], e.ana[1]) + "</p>" +
    '<p><span class="ex-l">' + t("من أين تأتي الأرقام", "Where the numbers come from") + "</span>" +
      (e.where ? t(e.where[0], e.where[1]) : t("من اللقطة المخزّنة جوه الملف؛ الحقل مذكور تحت الرقم.", "From the snapshot stored inside this file; the field is named under the figure.")) + "</p>" +
    '<p><span class="ex-l">' + t("لماذا يهم", "Why it matters") + "</span>" + t(e.why[0], e.why[1]) + "</p>" +
    "</div></details>";
}
function ex(key) { return explainHtml(EX[key]); }
function fieldEx(field) {
  var k = "field:" + field;
  return explainHtml(EX[k] || EX["field:" + field.replace(/ .*/, "")] || null);
}
