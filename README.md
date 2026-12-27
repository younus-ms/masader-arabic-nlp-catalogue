# كتالوج مسادر — Masader Arabic NLP catalogue

![لقطة من البرنامج / Screenshot](shots/en-overview-b.png)

**أسئلة يجيبها:** كم مجموعة بيانات عربية متاحة فعلًا؟ وأي اللهجات أقل تغطية؟
**Questions it answers:** How many Arabic datasets are actually available, and which dialects are least covered?

### تطبيق تحليل من كتالوج البيانات العربية (مصادر / ARBML) — ملف HTML واحد يعمل بدون إنترنت

**الملف:** `Masader.html` (حوالي 1.2 ميجابايت، البيانات مخزّنة جواه). افتحه بالدبل كليك، مفيش تثبيت ومفيش إنترنت.

## بالعربي

### إيه ده؟
تطبيق واحد بيحلّل **كتالوج مسادر** للبيانات العربية: 1,164 سجلاً، كل سجل بيانات أو مجموعة بيانات عربية بميتاداتا كاملة (اللهجة، الشكل، الحجم، الترخيص، المهام، الجهة، السنة). اللقطة من المستودع الرسمي `ARBML/masader` عند الإصدار `8425256` بتاريخ 2026-12-13.

### الشاشات
| الشاشة | فيها إيه |
|---|---|
| نظرة عامة | 8 أرقام رئيسية (الكتالوج، مصر، الساعات، التراخيص)، أربع جمل محسوبة، رسم النشر سنة بسنة، جدول تغطية كامل |
| السلاسل الزمنية | 10 مقاييس تختار منها (عدد، تراكمي، شكل، لغة، مصر، مؤسسة مصرية، غير تجاري، ساعات) من 2001 لـ 2026 |
| مقارنة الدول | مصر جنب 22 دولة عربية و3 أقاليم على 7 أبعاد (لهجة، شكل، وصول، ترخيص، موضوع، مهمة، استضافة) |
| محاكاة | إسقاط تراكمي 2027–2035 بمعادلة ظاهرة وحد أعلى وأدنى، مفصول عن المقاس |
| التحليلات المرقّمة | **101 تحليل** في 8 أقسام، كل واحد بمعادلة بأرقامها وافتراض وخلاصة مستخرجة من البيانات |
| المصادر والمنهج | الناشر، الإصدار، الترخيص بالحرف، قيد الاستخدام التجاري، مسار السحب، حدود المصدر، قاموس 18 حقلاً |

### المبادئ
- **مصر أولاً:** قسم كامل من 12+ تحليل عن مصر، وتعريفان معلنان (حقل اللهجة = Egypt يعطي 57، والتعريف الأوسع يعطي 127).
- **مفيش اختراع رقم:** كل رقم بيتحسب من اللقطة، وكل تحليل بيعرض معادلته بأرقامها.
- **الفراغات تفضل فراغات:** السنة الجزئية معلّمة، والأصفار المنشورة (5 سجلات) بتتعامل كفراغ مش كصفر.
- **مفيش جمع بين وحدات:** الجمل والتوكنات والساعات والوثائق بتتحسب كل واحدة لوحدها.
- **الأقاليم مش دول:** سجلات «الشام» و«الخليج» و«شمال أفريقيا» و«مختلط» مش بتُحسب لأي دولة.

### التحقق
- `verify.py`: يعيد حساب **44 رقماً** من الملفات الخام بكود مستقل تماماً عن التطبيق.
- `tools/verify_page.mjs`: يفتح التطبيق في كروم حقيقي، يقرأ الأرقام المطبوعة، يقارنها، ويضغط كل شاشة وكل قائمة في اللغتين.
- النتيجة: **44/44 مطابق، 0 خطأ JavaScript، 101/101 تحليل مكتمل في اللغتين**.
- 16 لقطة شاشة حقيقية في `screenshots/`.

## English

### What it is
A single offline HTML app analysing the **Masader** catalogue of Arabic datasets: 1,164 records, each an Arabic dataset with full metadata (dialect, form, volume, licence, tasks, provider, year). Snapshot from the official `ARBML/masader` repository at commit `8425256`, dated 2026-12-13.

### Screens
| Screen | What it holds |
|---|---|
| Overview | 8 headline figures (catalogue, Egypt, hours, licences), four computed sentences, a publication-year chart, a full coverage table |
| Time series | 10 selectable measures (count, cumulative, form, language, Egypt, Egyptian institution, non-commercial, hours) from 2001 to 2026 |
| Country comparison | Egypt beside 22 Arabic countries and 3 regions across 7 dimensions (dialect, form, access, licence, domain, task, host) |
| Simulation | Cumulative projection 2027–2035 with a printed formula and upper/lower bounds, kept apart from measured figures |
| Numbered analyses | **101 analyses** in 8 sections, each with the formula and its real numbers, an assumption and a conclusion drawn from the data |
| Sources and method | Publisher, release, licence word for word, the commercial-use restriction, the download path, the source's limits, a dictionary of 18 fields |

### Principles
- **Egypt first:** a full section of 12+ Egypt analyses, with two declared definitions (Dialect = Egypt gives 57; the wider definition gives 127).
- **No invented numbers:** every figure is computed from the snapshot, and every analysis prints its formula with its numbers.
- **Gaps stay gaps:** the partial year is marked, and the five published zeros are treated as gaps, not zeros.
- **No summing across units:** sentences, tokens, hours and documents are counted separately.
- **Regions are not countries:** Levant, Gulf, North Africa and mixed records enter no country figure.

### Verification
- `verify.py` recomputes **44 figures** from the raw record files with code entirely independent of the app.
- `tools/verify_page.mjs` opens the app in a real Chrome, reads the printed figures, compares them, and clicks every screen and control in both languages.
- Result: **44/44 matched, 0 JavaScript errors, 101/101 analyses complete in both languages**.
- 16 real screenshots in `screenshots/`.

### Source, licence and commercial use
The catalogue is published in a public GitHub repository under **GPL-3.0** (as GitHub reports it). Each record declares its own data licence: 408 records do not bar commercial use, **369 are non-commercial** (CC BY-NC, LDC agreement, ELRA, RAIL), 326 are unknown and 61 custom. "Unknown" is not permission. This app redistributes no one's data; it analyses the catalogue's metadata and cites it.

### Files
```
Masader.html          the app (single file, offline)
data/records.json     the untouched 1,164 record files at the snapshot commit
build_data.py         builds the compact payload from the records
build_app.py          assembles Masader.html from src/
src/                  the app's parts (core, explanations, screens, analyses, sources, wiring)
verify.py             independent recomputation of 44 figures
verify-expected.json  its output
tools/                CDP driver, self-test, page verification, screenshots
screenshots/          real screenshots, both languages
LOG.md                what was done, in order, with the numbers
CODE-GUIDE.md         how the app is built, part by part
```

## لينكس / Linux

```bash
bash run.sh
# ثم افتح http://localhost:8000/Masader.html في المتصفح
```

نفس الخطوات من شِل: السكربت يبدأ سيرفر محلي على المنفذ 8000 (غيّره بـ `PORT=9000 bash run.sh`).

```bash
bash run.sh
# then open http://localhost:8000/Masader.html in the browser
```

The same steps from a shell: the script starts a local server on port 8000 (change it with `PORT=9000 bash run.sh`).
