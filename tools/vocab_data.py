# Arabic display names for the catalogue's own vocabulary.
# Format: source_value | Arabic label   (English label = the source value, kept verbatim)

TASKS = """
machine translation|ترجمة آلية
speech recognition|التعرف على الكلام
language modeling|نمذجة اللغة
question answering|الإجابة عن الأسئلة
sentiment analysis|تحليل المشاعر
topic classification|تصنيف الموضوع
dialect identification|تحديد اللهجة
named entity recognition|التعرف على الكيانات المسماة
information retrieval|استرجاع المعلومات
multiple choice question answering|أسئلة اختيار من متعدد
part of speech tagging|تحديد أقسام الكلام
morphological analysis|تحليل صرفي
instruction tuning|ضبط التعليمات
optical character recognition|التعرف الضوئي على الحروف
summarization|التلخيص
offensive language detection|كشف اللغة المسيئة
emotion classification|تصنيف الانفعالات
language identification|تحديد اللغة
natural language inference|الاستدلال اللغوي
hate speech detection|كشف خطاب الكراهية
transliteration|النقل الحرفي
speaker identification|تحديد المتحدث
diacritization|التشكيل
safety evaluation|تقييم الأمان
text classification|تصنيف النصوص
sign language recognition|التعرف على لغة الإشارة
review classification|تصنيف التقييمات
fact checking|التحقق من الحقائق
gender identification|تحديد الجنس
stance detection|كشف الموقف
commonsense reasoning|الاستدلال بالمعرفة العامة
preference optimization|تحسين التفضيلات
text to speech|تحويل النص إلى كلام
fake news detection|كشف الأخبار المزيفة
image captioning|وصف الصور
semantic similarity|التشابه الدلالي
codeswitch detection|كشف التبديل اللغوي
hallucination detection|كشف التخريف
retrieval-augmented generation|التوليد المعزز بالاسترجاع
keyphrase extraction|استخراج العبارات المفتاحية
irony detection|كشف التهكم
dialogue generation|توليد الحوار
word sense disambiguation|إزالة غموض معنى الكلمة
propaganda detection|كشف الدعاية
readability assessment|تقييم سهولة القراءة
dependency parsing|الإعراب الاعتمادي
AI-generated text detection|كشف النص المولّد آلياً
answer grading|تصحيح الإجابات
event detection|كشف الأحداث
gender bias detection|كشف التحيز بين الجنسين
lexicon analysis|تحليل المعاجم
dictionary|معجم
misspelling detection|كشف الأخطاء الإملائية
poetry analysis|تحليل الشعر
embedding evaluation|تقييم التمثيلات المتجهية
bias detection|كشف التحيز
sarcasm detection|كشف السخرية
fill-in-the blank|ملء الفراغ
coreference resolution|ربط الضمائر والمراجع
intent detection|كشف النية
code generation|توليد الكود
grammatical analysis|تحليل نحوي
meter classification|تصنيف البحر العروضي
text generation|توليد النصوص
instruction following|اتباع التعليمات
other|أخرى
author profiling|رسم ملف المؤلف
relation extraction|استخراج العلاقات
stemming|التجذيع
lemmatization|الرد إلى الجذر
tokenization|التقطيع
deepfake detection|كشف التزييف العميق
text-to-SQL generation|توليد SQL من النص
grammatical error correction|تصحيح الأخطاء النحوية
entity retrieval|استرجاع الكيانات
crisis detection|كشف الأزمات
spam detection|كشف الرسائل المزعجة
paraphrase identification|تحديد إعادة الصياغة
scene text detection|كشف النص في المشاهد
cross-lingual information retrieval|استرجاع متعدد اللغات
agentic AI evaluation|تقييم الوكلاء الذكيين
syntactic parsing|التحليل النحوي التركيبي
stop words|كلمات الوقف
information extraction|استخراج المعلومات
misinformation detection|كشف المعلومات المضللة
authorship attribution|نسبة التأليف
multimodal evaluation|تقييم متعدد الوسائط
visual question answering|أسئلة عن الصور
video generation|توليد الفيديو
event linking|ربط الأحداث
spoken term detection|كشف المصطلح المنطوق
multiword expression identification|تحديد التعابير المركبة
humor detection|كشف الفكاهة
knowledge editing|تعديل المعرفة
punctuation detection|كشف الترقيم
linking|الربط
answerable questions detection|كشف الأسئلة القابلة للإجابة
speech act classification|تصنيف الأفعال الكلامية
word similarity|تشابه الكلمات
function calling|استدعاء الدوال
semantic role labeling|تحديد الأدوار الدلالية
mental health detection|كشف الصحة النفسية
document type classification|تصنيف نوع الوثيقة
hashtag prediction|التنبؤ بالهاشتاج
educational value of web documents|القيمة التعليمية لوثائق الويب
LLM judge evaluation|تقييم الحكّم النموذجي
emotion detection|كشف الانفعال
disease identification|تحديد المرض
plagiarism detection|كشف الانتحال
spoken language modeling|نمذجة اللغة المنطوقة
table to text|من الجدول إلى النص
troll detection|كشف الاستفزاز المتعمد
knowledge graphs|الرسوم المعرفية
"""

DOMAINS = """
general|عام
news|أخبار
society|مجتمع
culture|ثقافة
religion|دين
health|صحة
literature|أدب
politics|سياسة
science|علوم
education|تعليم
sports|رياضة
art|فن
crisis|أزمات
law|قانون
history|تاريخ
finance|تمويل
technology|تقنية
economics|اقتصاد
poetry|شعر
geography|جغرافيا
"""

SOURCES = """
social media|وسائل التواصل الاجتماعي
news articles|مقالات صحفية
reviews|تقييمات
commentary|تعليقات وشروح
books|كتب
wikipedia|ويكيبيديا
web pages|صفحات ويب
public datasets|بيانات عامة أخرى
TV channels|قنوات تلفزيونية
captions|تعليقات مصاحبة
LLM|نموذج لغوي
telephone conversations|مكالمات هاتفية
studio recordings|تسجيلات استوديو
subtitles|ترجمة مصاحبة
treebanks|بنوك إعرابية
web crawls|زحف ويب
manual construction|إنشاء يدوي
other|أخرى
"""

ANN = """
human annotation|توسيم بشري
human validation|مراجعة بشرية
machine annotation|توسيم آلي
LLM annotation|توسيم بنموذج لغوي
metadata-derived|مستخرج من الميتاداتا
inherited annotation|توسيم موروث
none|بدون توسيم
other|أخرى
"""

DIALECTS = """
Modern Standard Arabic|العربية الفصحى المعاصرة
Classical Arabic|العربية الفصحى التراثية
mixed|مختلط (أكثر من لهجة)
Levant|لهجات بلاد الشام
Gulf|لهجات الخليج
North Africa|لهجات شمال أفريقيا
Egypt|مصر
Saudi Arabia|السعودية
Morocco|المغرب
Jordan|الأردن
Algeria|الجزائر
Tunisia|تونس
Palestine|فلسطين
Lebanon|لبنان
Syria|سوريا
Iraq|العراق
United Arab Emirates|الإمارات
Qatar|قطر
Bahrain|البحرين
Kuwait|الكويت
Oman|عُمان
Yemen|اليمن
Sudan|السودان
Libya|ليبيا
Mauritania|موريتانيا
Djibouti|جيبوتي
Comoros|جزر القمر
Somalia|الصومال
South Sudan|جنوب السودان
"""

FORMS = """
text|نص
audio|صوت
images|صور
videos|فيديو
"""

ACCESS = """
Free|مجاني
Upon-Request|بطلب
With-Fee|بمقابل مالي
"""

SCRIPT = """
Arab|عربي
Latin|لاتيني
Arab-Latin|عربي ولاتيني
"""

UNITS = """
sentences|جملة
tokens|توكن
documents|وثيقة
hours|ساعة
images|صورة
videos|مقطع فيديو
conversations|محادثة
"""

HOSTS = """
other|أخرى
Gdrive|جوجل درايف
"""


def parse(block):
    out = {}
    for line in block.strip().splitlines():
        if not line.strip() or "|" not in line:
            continue
        k, v = line.split("|", 1)
        out[k.strip()] = [v.strip(), k.strip()]
    return out


def vocab():
    v = {
        "task": parse(TASKS),
        "domain": parse(DOMAINS),
        "source": parse(SOURCES),
        "ann": parse(ANN),
        "dialect": parse(DIALECTS),
        "form": parse(FORMS),
        "access": parse(ACCESS),
        "script": parse(SCRIPT),
        "unit": parse(UNITS),
        "host": parse(HOSTS),
    }
    return v
